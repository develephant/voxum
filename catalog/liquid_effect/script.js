import LiquidBackground from 'https://cdn.jsdelivr.net/npm/threejs-components@0.0.27/build/backgrounds/liquid1.min.js'

const app = LiquidBackground(document.getElementById('canvas'))

app.loadImage('river-rocks.jpg')
app.liquidPlane.material.metalness = 0.5 + Math.random() * 0.45
app.liquidPlane.material.roughness = 0.1 + Math.random() * 0.35
app.liquidPlane.uniforms.displacementScale.value = 3.5 + Math.random() * 3
app.setRain(true)