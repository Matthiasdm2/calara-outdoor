import Document, { Html, Head, Main, NextScript } from 'next/document'

class MyDocument extends Document {
  render() {
    return (
      <Html lang="nl">
        <Head>
          <meta charSet="utf-8" />
          <meta name="author" content="Calara Outdoor" />
          <meta name="theme-color" content="#D4AF37" />
          <meta name="description" content="Calara Outdoor: exclusieve teak meubels met Europese elegantie. 7 unieke collecties handgemaakt teak furniture voor villa's, resorts en moderne woningen." />

          <meta property="og:title" content="Calara Outdoor — Luxe Teak Meubels voor Tijdloos Buitenleven" />
          <meta property="og:description" content="Ontdek exclusieve teak meubels met Europese elegantie. 7 unieke collecties voor villa's en resorts." />
          <meta property="og:image" content="https://calara-outdoor.nl/images/hero.jpg" />

          {/* Twitter */}
          <meta property="twitter:card" content="summary_large_image" />
          <meta property="twitter:url" content="https://calara-outdoor.nl/" />
          <meta property="twitter:title" content="Calara Outdoor — Luxe Teak Meubels voor Tijdloos Buitenleven" />
          <meta property="twitter:description" content="Ontdek exclusieve teak meubels met Europese elegantie. 7 unieke collecties voor villa's en resorts." />
          <meta property="twitter:image" content="https://calara-outdoor.nl/images/hero.jpg" />

          {/* Performance optimizations */}
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
          <link rel="dns-prefetch" href="//calara-outdoor.nl" />

          {/* Favicon */}
          <link rel="icon" href="/favicon.ico" />
          <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
          <link rel="manifest" href="/manifest.json" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}

export default MyDocument
