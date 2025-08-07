// ==========================================
// AI VISUALIZATION SYSTEM
// ==========================================

class AIVisualization {
    constructor() {
        this.canvas = document.getElementById('ai-visualization');
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.mode = 'particles';
        this.nodes = [];
        this.connections = [];
        this.waves = [];
        this.fractals = [];
        this.time = 0;
        
        this.init();
    }
    
    init() {
        this.resize();
        this.createNodes();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        const container = this.canvas.parentElement;
        this.canvas.width = container.offsetWidth;
        this.canvas.height = container.offsetHeight;
    }
    
    createNodes() {
        const nodeCount = 50;
        for (let i = 0; i < nodeCount; i++) {
            this.nodes.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                radius: Math.random() * 3 + 2,
                connections: [],
                pulsePhase: Math.random() * Math.PI * 2
            });
        }
    }
    
    changeMode(newMode) {
        this.mode = newMode;
        
        switch(newMode) {
            case 'waves':
                this.initWaves();
                break;
            case 'neural':
                this.initNeuralNet();
                break;
            case 'fractal':
                this.initFractal();
                break;
        }
    }
    
    initWaves() {
        this.waves = [];
        for (let i = 0; i < 5; i++) {
            this.waves.push({
                amplitude: Math.random() * 50 + 20,
                frequency: Math.random() * 0.02 + 0.01,
                phase: Math.random() * Math.PI * 2,
                speed: Math.random() * 0.02 + 0.01,
                color: `hsl(${180 + Math.random() * 60}, 100%, 50%)`
            });
        }
    }
    
    initNeuralNet() {
        // Create neural network structure
        this.nodes = [];
        const layers = [5, 8, 8, 5, 3];
        const layerSpacing = this.canvas.width / (layers.length + 1);
        
        layers.forEach((nodeCount, layerIndex) => {
            const nodeSpacing = this.canvas.height / (nodeCount + 1);
            for (let i = 0; i < nodeCount; i++) {
                this.nodes.push({
                    x: layerSpacing * (layerIndex + 1),
                    y: nodeSpacing * (i + 1),
                    layer: layerIndex,
                    activation: 0,
                    radius: 8
                });
            }
        });
    }
    
    initFractal() {
        this.fractals = [{
            x: this.canvas.width / 2,
            y: this.canvas.height / 2,
            size: 150,
            angle: 0,
            depth: 5
        }];
    }
    
    animate() {
        this.time += 0.01;
        
        // Clear canvas with fade effect
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        switch(this.mode) {
            case 'particles':
                this.drawParticles();
                break;
            case 'waves':
                this.drawWaves();
                break;
            case 'neural':
                this.drawNeuralNet();
                break;
            case 'fractal':
                this.drawFractal();
                break;
        }
        
        requestAnimationFrame(() => this.animate());
    }
    
    drawParticles() {
        // Update nodes
        this.nodes.forEach(node => {
            node.x += node.vx;
            node.y += node.vy;
            
            // Bounce off walls
            if (node.x < 0 || node.x > this.canvas.width) node.vx *= -1;
            if (node.y < 0 || node.y > this.canvas.height) node.vy *= -1;
            
            // Keep in bounds
            node.x = Math.max(0, Math.min(this.canvas.width, node.x));
            node.y = Math.max(0, Math.min(this.canvas.height, node.y));
            
            // Pulse effect
            node.pulsePhase += 0.05;
        });
        
        // Draw connections
        this.nodes.forEach((node, i) => {
            this.nodes.slice(i + 1).forEach(otherNode => {
                const dx = node.x - otherNode.x;
                const dy = node.y - otherNode.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    const opacity = (1 - distance / 100) * 0.5;
                    this.ctx.strokeStyle = `rgba(0, 255, 255, ${opacity})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.beginPath();
                    this.ctx.moveTo(node.x, node.y);
                    this.ctx.lineTo(otherNode.x, otherNode.y);
                    this.ctx.stroke();
                }
            });
        });
        
        // Draw nodes
        this.nodes.forEach(node => {
            const pulse = Math.sin(node.pulsePhase) * 0.5 + 1;
            
            this.ctx.fillStyle = '#00ffff';
            this.ctx.shadowBlur = 20 * pulse;
            this.ctx.shadowColor = '#00ffff';
            this.ctx.beginPath();
            this.ctx.arc(node.x, node.y, node.radius * pulse, 0, Math.PI * 2);
            this.ctx.fill();
            
            this.ctx.shadowBlur = 0;
        });
    }
    
    drawWaves() {
        this.ctx.strokeStyle = '#00ffff';
        this.ctx.lineWidth = 2;
        
        this.waves.forEach(wave => {
            this.ctx.strokeStyle = wave.color;
            this.ctx.beginPath();
            
            for (let x = 0; x < this.canvas.width; x += 5) {
                const y = this.canvas.height / 2 + 
                         Math.sin(x * wave.frequency + this.time * wave.speed + wave.phase) * wave.amplitude;
                
                if (x === 0) {
                    this.ctx.moveTo(x, y);
                } else {
                    this.ctx.lineTo(x, y);
                }
            }
            
            this.ctx.stroke();
        });
    }
    
    drawNeuralNet() {
        // Animate activations
        this.nodes.forEach(node => {
            node.activation = Math.sin(this.time + node.x * 0.01 + node.y * 0.01) * 0.5 + 0.5;
        });
        
        // Draw connections
        this.nodes.forEach((node, i) => {
            this.nodes.forEach((otherNode, j) => {
                if (Math.abs(node.layer - otherNode.layer) === 1 && node.layer < otherNode.layer) {
                    const activation = (node.activation + otherNode.activation) / 2;
                    this.ctx.strokeStyle = `rgba(0, 255, 255, ${activation * 0.3})`;
                    this.ctx.lineWidth = activation * 2;
                    this.ctx.beginPath();
                    this.ctx.moveTo(node.x, node.y);
                    this.ctx.lineTo(otherNode.x, otherNode.y);
                    this.ctx.stroke();
                }
            });
        });
        
        // Draw nodes
        this.nodes.forEach(node => {
            const gradient = this.ctx.createRadialGradient(
                node.x, node.y, 0,
                node.x, node.y, node.radius
            );
            gradient.addColorStop(0, `rgba(0, 255, 255, ${node.activation})`);
            gradient.addColorStop(1, `rgba(0, 255, 255, 0)`);
            
            this.ctx.fillStyle = gradient;
            this.ctx.beginPath();
            this.ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }
    
    drawFractal() {
        this.fractals.forEach(fractal => {
            fractal.angle += 0.01;
            this.drawFractalRecursive(
                fractal.x, 
                fractal.y, 
                fractal.size, 
                fractal.angle, 
                fractal.depth
            );
        });
    }
    
    drawFractalRecursive(x, y, size, angle, depth) {
        if (depth <= 0) return;
        
        const hue = (depth * 60 + this.time * 50) % 360;
        this.ctx.strokeStyle = `hsl(${hue}, 100%, 50%)`;
        this.ctx.lineWidth = depth * 0.5;
        
        for (let i = 0; i < 6; i++) {
            const angleOffset = (Math.PI * 2 / 6) * i + angle;
            const newX = x + Math.cos(angleOffset) * size;
            const newY = y + Math.sin(angleOffset) * size;
            
            this.ctx.beginPath();
            this.ctx.moveTo(x, y);
            this.ctx.lineTo(newX, newY);
            this.ctx.stroke();
            
            if (depth > 1) {
                this.drawFractalRecursive(newX, newY, size * 0.5, angle * 1.5, depth - 1);
            }
        }
    }
}

// Change visualization mode
function changeVisualization(mode) {
    if (window.aiViz) {
        window.aiViz.changeMode(mode);
    }
}

// Initialize AI Visualization
window.addEventListener('load', () => {
    window.aiViz = new AIVisualization();
});