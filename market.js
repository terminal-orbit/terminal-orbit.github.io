{
  const get = id => document.getElementById(id)
  const plot = get('plot')
  const choices = document.querySelector('.choices')
  const markets = {
    IHSG: ['Indeks Harga Saham Gabungan', '^JKSE', ''],
    'Reksa dana': ['ABF IBI Fund · NAB per unit', 'RD13', 'Rp'],
    'IDR/USD': ['Nilai 1 rupiah dalam dolar AS', 'USDIDR=X', 'US$'],
    'USD/IDR': ['Nilai 1 dolar AS dalam rupiah', 'USDIDR=X', 'Rp'],
    Emas: ['Emas berjangka · GC=F', 'GC=F', 'US$'],
    Perak: ['Perak berjangka · SI=F', 'SI=F', 'US$']
  }
  const dateFormat = new Intl.DateTimeFormat('id-ID', {dateStyle:'medium',timeZone:'UTC'})
  function draw(key) {
    const [title, ticker, unit] = markets[key]
    const inverse = key === 'IDR/USD'
    const fund = key === 'Reksa dana'
    const rows = inverse ? historyData['USD/IDR'].map(([date,v]) => [date,1/v]) : historyData[key]
    for (const button of choices.children) button.setAttribute('aria-pressed',button.textContent === key)
    get('instrument').textContent = title
    get('source').href = fund ? 'https://reksadana.risanb.com/csv/nav/RD13.csv' : 'https://finance.yahoo.com/quote/'+encodeURIComponent(ticker)+'/history/'
    get('source').textContent = fund ? 'Reksadana ID' : inverse ? 'Yahoo Finance (1 ÷ USD/IDR)' : 'Yahoo Finance'
    const values = rows.map(r => r[1])
    const low = Math.min(...values), high = Math.max(...values)
    const start = Date.parse(rows[0][0]), span = Date.parse(rows.at(-1)[0])-start
    const axis = document.querySelector('.range')
    const ticks = [start,start+61*86400000,start+121*86400000,start+span]
    const fmt = new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'short',timeZone:'UTC'})
    axis.replaceChildren(...ticks.map(t => {
      const label = document.createElement('span')
      label.textContent = fmt.format(t)
      label.style.left = (t-start)/span*100+'%'
      return label
    }))
    const guides = ticks.map(t => 'M'+(t-start)/span*1000+' 0V240').join(' ')
    const points = rows.map(([d,v]) => [1000*(Date.parse(d)-start)/span, 222-204*(v-low)/(high-low)])
    const path = 'M'+points.join(' L')
    plot.setAttribute('viewBox','0 0 1000 240')
    plot.setAttribute('preserveAspectRatio','none')
    plot.innerHTML = `<defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="#a699ff" stop-opacity=".32"/><stop offset="1" stop-color="#a699ff" stop-opacity="0"/></linearGradient></defs>
      <path d="${guides}" stroke="#ffffff21" stroke-dasharray="4 5"/>
      <path d="M0 20H1000 M0 70H1000 M0 120H1000 M0 170H1000 M0 220H1000" stroke="#ffffff18"/>
      <path d="${path} V240 H0 Z" fill="url(#shade)"/>
      <path d="${path}" fill="none" stroke="#b4a6ff" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
      <line y2="240" stroke="#ddd6ff" stroke-dasharray="4 4"/> `
    const marker = plot.querySelector('line')
    let index
    function show(i) {
      index = Math.max(0,Math.min(rows.length-1,i))
      const [day,v] = rows[index]
      const tag = get('dateTag')
      tag.textContent = dateFormat.format(Date.parse(day))
      tag.style.left = 'clamp(53px,'+points[index][0]/10+'%,calc(100% - 53px))'
      marker.setAttribute('x1',points[index][0])
      marker.setAttribute('x2',points[index][0])
      get('value').textContent = dateFormat.format(Date.parse(day))+' · '+unit+v.toLocaleString('id-ID',{maximumFractionDigits:inverse?9:2})
    }
    plot.onpointermove = plot.onpointerdown = e => {
      const rect = plot.getBoundingClientRect()
      const x = (e.clientX-rect.left)*1000/rect.width
      show(points.reduce((best,p,i) => Math.abs(p[0]-x)<Math.abs(points[best][0]-x)?i:best,0))
    }
    plot.onkeydown = e => {
      if (!['ArrowLeft','ArrowRight'].includes(e.key)) return
      e.preventDefault()
      show(index+(e.key==='ArrowLeft'?-1:1))
    }
    show(rows.length-1)
  }
  for (const key of Object.keys(markets)) {
    const button = document.createElement('button')
    button.textContent = key
    button.onclick = () => draw(key)
    choices.append(button)
  }
  draw('IHSG')
}
