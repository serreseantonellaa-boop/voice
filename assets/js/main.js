
const hydra = new Hydra({ detectAudio: true })

// define cuantas bandas querés analizar y cuán “suave” reacciona
a.setBins(5)
a.setSmooth(0.8)

osc(
  () => 10 + a.fft[0] * 80,   // frecuencia reacciona a graves
  0.05,
  () => a.fft[1] * 2          // offset reacciona a otra banda
  
)
.color(255/125,0,255/125)
.rotate(Math.PI /6, 0.05)
.kaleid(20)
.blend(
    noise(10, 0.4)
    .kaleid(6), 0.6
)
.out()
