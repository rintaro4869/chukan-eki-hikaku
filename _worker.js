const comparisonPage = 'https://ekidoko.com/compare/'

export default {
  fetch(request) {
    const query = new URL(request.url).search
    return new Response(null, {
      status: 301,
      headers: {
        Location: comparisonPage + query,
        'Cache-Control': 'public, max-age=3600',
      },
    })
  },
}
