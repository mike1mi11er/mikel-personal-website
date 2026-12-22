const base = 'https://ubook-d4gh9iup82fa06eae-1522777626.ap-shanghai.app.tcloudbase.com/mikel-'
export default {
  async fetch(req, env) {
    const url = new URL(req.url)
    const route = /^\/api\/(diary|collections)$/.exec(url.pathname)?.[1]
    if (!route) return env.ASSETS.fetch(req)
    const post = req.method === 'POST'
    if (!post && !(route === 'diary' && req.method === 'GET')) return new Response(null,{status:405})
    if (post && (req.headers.get('Origin') !== url.origin ||
        req.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json')) {
      return new Response(null,{status:403})
    }
    const options = { method:req.method, redirect:'manual', headers:{
      'Content-Type':route === 'collections' ? 'text/plain;charset=UTF-8' : 'application/json'
    }}
    if (post) {
      try { options.body = JSON.stringify(await req.json()) }
      catch { return new Response(null,{status:400}) }
    }
    try {
      const result = await fetch(base + route, options)
      if (result.status >= 300 && result.status < 400) return new Response(null,{status:502})
      return new Response(result.body,{status:result.status,headers:{
        'Content-Type':'application/json;charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'
      }})
    } catch { return new Response(null,{status:502}) }
  }
}
