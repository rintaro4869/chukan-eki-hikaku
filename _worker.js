export default {
  fetch(request) {
    const source = new URL(request.url)
    const destination = new URL('https://ekidoko.com/compare/')
    destination.search = source.search
    return new Response(null, {
      status: 301,
      headers: {
        Location: destination.toString(),
        'Cache-Control': 'public, max-age=3600',
      },
    })
  },
}
