import { Project } from '../Types'


export const projects: Project[] = [
  {
    id: 'kiss-graph.com',
    preview: {
      name: 'kiss-graph.com',
      contents: [
        '// Social 3d graph (in browser)',
        '',
        'My pet project. Users submit gossips about who kissed who)) Site renders it into interactive 3D graph',
        'Real time render of 2k+ nodes. Can add new nodes and recalculate graph 3D structure',
        '',
        { type: 'button', title: 'Try', link: 'https://kiss-graph.com', newTab: true },
        '',
        { type: 'img', src: '/kiss-graph.jpg', maxWidth: '90%', appearPixelated: true, loadAfterWindowLoad: true }
      ]
    }
  },
  {
    id: 'Layout3d',
    preview: {
      name: 'Layout3d',
      contents: [
        '// 3D apartment floorplan editor (in browser)',
        '',
        '2023-2026 I worked full time on development of a browser-based apartment floorplan editor',
        'I architected and developed full 3d visualisation system. Procedural generation and rendering of 3D apartment scenes from 2D plan. Plan edits in 3D sync with 2D and vice versa',
        'I engineered a multi-level background caching and pre-calculation system for user editing scenarios, ensuring instant switching between floor slices. Complex scenes kept native browser FPS',
        '',
        { type: 'button', title: 'Unreleased', newTab: true },
        '',
        { type: 'img', src: '/Layout3d.jpg', maxWidth: '90%', appearPixelated: true, loadAfterWindowLoad: true }
      ]
    }
  },
  {
    id: 'Artists UBI',
    preview: {
      name: 'Artists UBI',
      contents: [
        '// Landing with 3D game (in browser)',
        '',
        'I developed simple 3D game for AR-theater promo',
        '',
        { type: 'button', title: 'Try', link: 'https://the-sociophobic.github.io/Vilisov-BBD', newTab: true },
        '',
        { type: 'img', src: '/UBI.jpg', maxWidth: '90%', appearPixelated: true, loadAfterWindowLoad: true }
      ]
    }
  },
  {
    id: 'Fabriq',
    preview: {
      name: 'Fabriq',
      contents: [
        '// E-commerce platfotm with 3D interface (in browser)',
        '',
        'In 2023 I worked as a Web3D developer on NDA project. I made 3D visualization of 10k+ items. Wrote a lot of custom shaders and optimisations',
        'All in all it looked like Assassin\'s Creed Animus))',
        '',
        { type: 'button', title: 'Unreleased' },
        '',
        { type: 'img', src: '/Fabriq.jpg', maxWidth: '90%', appearPixelated: true, loadAfterWindowLoad: true }
      ]
    }
  },

  {
    id: 'splaces',
    preview: {
      name: 'splaces',
      contents: [
        '// Landing page',
        '',
        { type: 'button', title: 'Try', link: 'https://the-sociophobic.github.io/splaces', newTab: true },
        '',
        { type: 'img', src: '/splaces.jpg', maxWidth: '90%', appearPixelated: true, loadAfterWindowLoad: true }
      ]
    }
  },
  {
    id: 'architekturno.ru',
    preview: {
      name: 'architekturno.ru',
      contents: [
        '// Landing page',
        '',
        { type: 'button', title: 'Try', link: 'https://architekturno.ru/', newTab: true },
        '',
        { type: 'img', src: '/architekturno.jpg', maxWidth: '90%', appearPixelated: true, loadAfterWindowLoad: true }
      ]
    }
  },
  {
    id: 'New European Festival',
    preview: {
      name: 'New European Festival',
      contents: [
        '// Landing page',
        '',
        { type: 'button', title: 'Try', link: 'https://the-sociophobic.github.io/NET-logo', newTab: true },
        '',
        { type: 'img', src: '/NET-Logo.jpg', maxWidth: '90%', appearPixelated: true, loadAfterWindowLoad: true }
      ]
    }
  },
  {
    id: 'Perfobufet',
    preview: {
      name: 'Perfobufet',
      contents: [
        '// Landing page',
        '',
        { type: 'button', title: 'Try', link: 'https://the-sociophobic.github.io/perfobufet', newTab: true },
        '',
        { type: 'img', src: '/perfobufet.jpg', maxWidth: '90%', appearPixelated: true, loadAfterWindowLoad: true }
      ]
    }
  },
]
