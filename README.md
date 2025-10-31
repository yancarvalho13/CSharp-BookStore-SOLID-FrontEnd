## 🗺️ Front-end de Simulação de Entrega (React + Leaflet)

O front-end deste projeto foi desenvolvido utilizando **React**, **TypeScript**, **TailwindCSS**, **React Leaflet**, **Axios** e **Lucide Icons**.  
Ele permite **visualizar em tempo real a simulação de entrega de livros** a partir do backend .NET disponível neste repositório.  
O sistema consome rotas geradas pelo **OSRM (Open Source Routing Machine)**, executado localmente via Docker, com o mapa extraído da **região Nordeste do Brasil**.

A aplicação faz a requisição diretamente ao **backend da [BookStore SOLID API](https://github.com/yancarvalho13/CSharp-BookStore-SOLID)** e traça o trajeto entre o ponto de origem (biblioteca) e um endereço aleatório de Salvador, exibindo o deslocamento no mapa.

### 🔧 Tecnologias Utilizadas

- **React + Vite**
- **React Leaflet / Leaflet**
- **Axios** (integração com OSRM e backend)
- **Lucide React** (ícones SVG dinâmicos)
- **TailwindCSS** (estilização moderna)

### 🧭 Funcionalidades

- Exibição do mapa renderizado com OpenStreetMap  
- Consumo de rotas do OSRM local  
- Desenho da rota e simulação de deslocamento  
- Integração direta com o backend .NET SOLID
