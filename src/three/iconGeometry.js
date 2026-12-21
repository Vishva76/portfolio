import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { ExtrudeGeometry } from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'

const loader = new SVGLoader()

/** Turns a react-icons component (24×24 SVG) into an extruded, bevelled 3D logo. */
export function iconToGeometry(Icon, size = 1) {
  const markup = renderToStaticMarkup(createElement(Icon, { size: 24 }))
  const { paths } = loader.parse(markup)
  const shapes = paths.flatMap((p) => p.toShapes(true))
  const geo = new ExtrudeGeometry(shapes, {
    depth: 2.4,
    bevelEnabled: true,
    bevelThickness: 0.5,
    bevelSize: 0.3,
    bevelSegments: 2,
    curveSegments: 10,
  })
  geo.center()
  geo.rotateX(Math.PI) // SVG y axis points down
  geo.scale(size / 24, size / 24, size / 24)
  return geo
}
