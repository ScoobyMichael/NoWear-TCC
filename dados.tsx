export default function Dados(){

    const session1 = [
      {
        id: '1',
        titulo: 'Artistas mais Populares',
        dados: [
           { id: '1', nome: 'Luna Silva', estilo: 'Pop',imagem: `https://picsum.photos/200/300?random=${Math.random()}` },
    { id: '2', nome: 'Rafa Groove', estilo: 'Funk Soul',imagem: `https://picsum.photos/200/300?random=${Math.random()}` },
    { id: '3', nome: 'Maya Torres', estilo: 'Indie Rock',imagem: `https://picsum.photos/200/300?random=${Math.random()}` },
    { id: '4', nome: 'Zion Beats', estilo: 'Hip-Hop Lo-Fi',imagem: `https://picsum.photos/200/300?random=${Math.random()}` },
    { id: '5', nome: 'Noah Costa', estilo: 'MPB Contemporânea',imagem: `https://picsum.photos/200/300?random=${Math.random()}` },
    { id: '6', nome: 'Kiara Luz', estilo: 'Trap Melódico',imagem: `https://picsum.photos/200/300?random=${Math.random()}` },
        ]
      },
    /*  {
        id: '2',
        titulo: 'Play list Recomendadas',
        dados: Array.from({ length: 8 }, (_, i) => (
          {
          id: `s${i}`,
          nome: `Playlist ${i + 1}`,
          imagem: 'https://picsum.photos/200/300?random=${Math.random()}',
          }
        ))
      },   
      {
        id: '3',
        titulo: 'Sua Radio',
        dados: Array.from({ length: 8 }, (_, i) => ({
          id: `s${i}`,
          nome: `Mix ${i + 1}`,
          imagem: 'https://picsum.photos/400/600?random=' + (i + 10),
        })),
      },*/ 
    ];
    const session2 = [
      {
        id: '1',
        titulo: 'Artistas mais Populares',
        dados: Array.from({ length: 3 }, (_, i) => ({
          id: `p${i}`,
          nome: `Hip hop 2000`,
          imagem: 'https://picsum.photos/400/600?random=' + (i + 1),
        })),
      },
      {
        id: '2',
        titulo: 'Play list Recomendadas',
        dados: Array.from({ length: 3 }, (_, i) => (
          {
          id: `s${i}`,
          nome: `Playlist ${i + 1}`,
          imagem: 'https://picsum.photos/400/600?random=' + (i + 10),
          }
        ))
      }, 
      {
        id: '3',
        titulo: 'Play list Recomendadas',
        dados: Array.from({ length: 3 }, (_, i) => (
          {
          id: `s${i}`,
          nome: `Playlist ${i + 1}`,
          imagem: 'https://picsum.photos/400/600?random=' + (i + 10),
          }
        ))
      }, 
    
        ]

  const session3 = [
    {
      id: '3',
      titulo: 'Sua Radio',
      dado: [
        {
          dados: Array.from({ length: 3 }, (_, i) => ({
            id: `s${i}`,
            nome: `Mix ${i + 1}`,
            imagem: 'https://picsum.photos/400/600?random=' + (i + 10),
            })),
        },
        {
          dados: Array.from({ length: 3 }, (_, i) => ({
            id: `s${i}`,
            nome: `Mix ${i + 1}`,
            imagem: 'https://picsum.photos/400/600?random=' + (i + 10),
          })),
        
        }
      ] 
    },
    
  ]

  return{
    session1,session2
  }
}