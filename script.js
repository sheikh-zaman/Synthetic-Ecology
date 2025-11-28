// Ecosystem Designer
class EcosystemDesigner {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.species = [];
        this.speciesCounter = 0;
        this.draggedElement = null;
        this.offset = { x: 0, y: 0 };
        this.init();
    }

    init() {
        // Add event listeners for adding species
        document.getElementById('addFloraBtn').addEventListener('click', () => this.addSpecies('flora'));
        document.getElementById('addFaunaBtn').addEventListener('click', () => this.addSpecies('fauna'));
        document.getElementById('resetBtn').addEventListener('click', () => this.reset());
        
    }

    addSpecies(type) {
        const speciesId = `species-${this.speciesCounter++}`;
        const species = {
            id: speciesId,
            type: type,
            x: Math.random() * (this.canvas.offsetWidth - 50) + 25,
            y: Math.random() * (this.canvas.offsetHeight - 50) + 25
        };

        const speciesElement = document.createElement('div');
        speciesElement.id = speciesId;
        speciesElement.className = `species-item species-${type}`;
        speciesElement.style.left = `${species.x}px`;
        speciesElement.style.top = `${species.y}px`;
        speciesElement.draggable = true;
        
        // Add drag event listeners
        speciesElement.addEventListener('dragstart', (e) => {
            this.draggedElement = speciesElement;
            const rect = speciesElement.getBoundingClientRect();
            this.offset.x = e.clientX - rect.left;
            this.offset.y = e.clientY - rect.top;
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/html', speciesElement.id);
            speciesElement.style.opacity = '0.5';
        });

        speciesElement.addEventListener('dragend', (e) => {
            speciesElement.style.opacity = '1';
            this.draggedElement = null;
        });

        this.canvas.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
        });

        this.canvas.addEventListener('drop', (e) => {
            e.preventDefault();
            if (this.draggedElement) {
                const rect = this.canvas.getBoundingClientRect();
                const x = e.clientX - rect.left - this.offset.x;
                const y = e.clientY - rect.top - this.offset.y;
                
                // Constrain to canvas bounds
                const maxX = this.canvas.offsetWidth - 40;
                const maxY = this.canvas.offsetHeight - 40;
                
                const finalX = Math.max(0, Math.min(x, maxX));
                const finalY = Math.max(0, Math.min(y, maxY));
                
                this.draggedElement.style.left = `${finalX}px`;
                this.draggedElement.style.top = `${finalY}px`;
                
                // Update species data
                const speciesIndex = this.species.findIndex(s => s.id === this.draggedElement.id);
                if (speciesIndex !== -1) {
                    this.species[speciesIndex].x = finalX;
                    this.species[speciesIndex].y = finalY;
                }
            }
        });

        // Add click to remove
        speciesElement.addEventListener('dblclick', () => {
            this.removeSpecies(speciesId);
        });

        // Add tooltip
        speciesElement.title = `Double-click to remove\nType: ${type}`;

        this.canvas.appendChild(speciesElement);
        this.species.push(species);
    }

    removeSpecies(speciesId) {
        const element = document.getElementById(speciesId);
        if (element) {
            element.remove();
        }
        this.species = this.species.filter(s => s.id !== speciesId);
    }

    reset() {
        this.species.forEach(species => {
            const element = document.getElementById(species.id);
            if (element) {
                element.remove();
            }
        });
        this.species = [];
        this.speciesCounter = 0;
    }

    getSpecies() {
        return this.species;
    }
}

// Species Interaction Simulator
class SpeciesInteractionSimulator {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.species = [];
        this.interactions = [];
        this.generation = 1;
        this.animationId = null;
        this.init();
    }

    init() {
        // Create initial species
        this.createInitialSpecies();
        this.startSimulation();
        
        // Update stats
        this.updateStats();
    }

    createInitialSpecies() {
        const canvasWidth = this.canvas.offsetWidth;
        const canvasHeight = this.canvas.offsetHeight;
        
        // Create 3-5 flora
        const floraCount = 3 + Math.floor(Math.random() * 3);
        for (let i = 0; i < floraCount; i++) {
            this.addSpecies('flora', {
                x: Math.random() * (canvasWidth - 50) + 25,
                y: Math.random() * (canvasHeight - 50) + 25,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                energy: 100
            });
        }
        
        // Create 2-4 fauna
        const faunaCount = 2 + Math.floor(Math.random() * 3);
        for (let i = 0; i < faunaCount; i++) {
            this.addSpecies('fauna', {
                x: Math.random() * (canvasWidth - 50) + 25,
                y: Math.random() * (canvasHeight - 50) + 25,
                vx: (Math.random() - 0.5) * 1,
                vy: (Math.random() - 0.5) * 1,
                energy: 80
            });
        }
    }

    addSpecies(type, config = {}) {
        const speciesId = `sim-species-${Date.now()}-${Math.random()}`;
        const species = {
            id: speciesId,
            type: type,
            x: config.x || Math.random() * (this.canvas.offsetWidth - 50) + 25,
            y: config.y || Math.random() * (this.canvas.offsetHeight - 50) + 25,
            vx: config.vx || (Math.random() - 0.5) * 1,
            vy: config.vy || (Math.random() - 0.5) * 1,
            energy: config.energy || 100,
            age: 0,
            reproductionCooldown: 0
        };

        const speciesElement = document.createElement('div');
        speciesElement.id = speciesId;
        speciesElement.className = `species-item species-${type}`;
        speciesElement.style.left = `${species.x}px`;
        speciesElement.style.top = `${species.y}px`;
        
        this.canvas.appendChild(speciesElement);
        this.species.push(species);
    }

    startSimulation() {
        const animate = () => {
            this.update();
            this.draw();
            this.animationId = requestAnimationFrame(animate);
        };
        animate();
    }

    update() {
        const canvasWidth = this.canvas.offsetWidth;
        const canvasHeight = this.canvas.offsetHeight;
        
        // Update species positions and behaviors
        this.species.forEach((species, index) => {
            // Update position
            species.x += species.vx;
            species.y += species.vy;
            
            // Boundary collision
            if (species.x <= 25 || species.x >= canvasWidth - 25) {
                species.vx *= -1;
                species.x = Math.max(25, Math.min(species.x, canvasWidth - 25));
            }
            if (species.y <= 25 || species.y >= canvasHeight - 25) {
                species.vy *= -1;
                species.y = Math.max(25, Math.min(species.y, canvasHeight - 25));
            }
            
            // Update energy and age
            species.energy -= 0.1;
            species.age += 0.1;
            species.reproductionCooldown = Math.max(0, species.reproductionCooldown - 0.1);
            
            // Check for interactions
            this.checkInteractions(species, index);
            
            // Reproduction
            if (species.energy > 150 && species.reproductionCooldown === 0 && Math.random() < 0.001) {
                this.reproduce(species);
            }
            
            // Death
            if (species.energy <= 0 || species.age > 1000) {
                this.removeSpecies(species.id);
            }
        });
        
        // Update interactions
        this.updateInteractions();
        
        // Update generation occasionally
        if (Math.random() < 0.0001) {
            this.generation++;
            this.updateStats();
        }
    }

    checkInteractions(species, index) {
        this.species.forEach((other, otherIndex) => {
            if (index === otherIndex) return;
            
            const dx = species.x - other.x;
            const dy = species.y - other.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            // Interaction range
            if (distance < 60) {
                // Flora-Fauna interaction (predation/symbiosis)
                if (species.type !== other.type) {
                    if (species.type === 'fauna' && other.type === 'flora') {
                        // Fauna consumes flora
                        species.energy = Math.min(200, species.energy + 5);
                        other.energy -= 2;
                    }
                }
                
                // Same species interaction (competition/cooperation)
                if (species.type === other.type) {
                    if (distance < 30) {
                        // Too close - competition
                        species.vx += (Math.random() - 0.5) * 0.5;
                        species.vy += (Math.random() - 0.5) * 0.5;
                    }
                }
                
                // Create visual interaction line
                this.createInteractionLine(species, other, distance);
            }
        });
    }

    createInteractionLine(species1, species2, distance) {
        const lineId = `line-${species1.id}-${species2.id}`;
        
        // Remove existing line if present
        const existingLine = document.getElementById(lineId);
        if (existingLine) {
            existingLine.remove();
        }
        
        if (distance < 60) {
            const line = document.createElement('div');
            line.id = lineId;
            line.className = 'interaction-line';
            
            const x1 = species1.x + 20;
            const y1 = species1.y + 20;
            const x2 = species2.x + 20;
            const y2 = species2.y + 20;
            
            const length = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
            const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
            
            line.style.width = `${length}px`;
            line.style.left = `${x1}px`;
            line.style.top = `${y1}px`;
            line.style.transform = `rotate(${angle}deg)`;
            line.style.transformOrigin = '0 50%';
            
            this.canvas.appendChild(line);
            this.interactions.push({ id: lineId, timestamp: Date.now() });
        }
    }

    updateInteractions() {
        // Remove old interactions
        const now = Date.now();
        this.interactions = this.interactions.filter(interaction => {
            if (now - interaction.timestamp > 2000) {
                const line = document.getElementById(interaction.id);
                if (line) {
                    line.remove();
                }
                return false;
            }
            return true;
        });
    }

    reproduce(species) {
        species.energy -= 50;
        species.reproductionCooldown = 200;
        
        const offspring = {
            x: species.x + (Math.random() - 0.5) * 40,
            y: species.y + (Math.random() - 0.5) * 40,
            vx: species.vx + (Math.random() - 0.5) * 0.5,
            vy: species.vy + (Math.random() - 0.5) * 0.5,
            energy: 50
        };
        
        this.addSpecies(species.type, offspring);
    }

    removeSpecies(speciesId) {
        const element = document.getElementById(speciesId);
        if (element) {
            element.remove();
        }
        this.species = this.species.filter(s => s.id !== speciesId);
    }

    draw() {
        this.species.forEach(species => {
            const element = document.getElementById(species.id);
            if (element) {
                element.style.left = `${species.x}px`;
                element.style.top = `${species.y}px`;
                
                // Visual feedback based on energy
                const opacity = Math.max(0.5, Math.min(1, species.energy / 100));
                element.style.opacity = opacity;
                
                // Size based on energy
                const scale = 0.8 + (species.energy / 200) * 0.4;
                element.style.transform = `scale(${scale})`;
            }
        });
        
        // Update stats periodically
        if (Math.random() < 0.1) {
            this.updateStats();
        }
    }

    updateStats() {
        document.getElementById('speciesCount').textContent = this.species.length;
        document.getElementById('interactionCount').textContent = this.interactions.length;
        document.getElementById('generationCount').textContent = this.generation;
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Ecosystem Designer
    const designer = new EcosystemDesigner('designerCanvas');
    
    // Initialize Species Interaction Simulator
    const simulator = new SpeciesInteractionSimulator('simulatorCanvas');
    
    // Add some initial species to designer for demo
    setTimeout(() => {
        designer.addSpecies('flora');
        designer.addSpecies('fauna');
        designer.addSpecies('flora');
    }, 500);
});

