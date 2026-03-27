import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';

function App() {
  let ScrollList = null;
  let i = 0;
  const author = 'Mateus Hilberath Costa';
  const date = '02/2026';

  // Arrays com 9 itens conforme solicitado
  let ArrayNames = ['Amy Farha', 'Chris Jackson', 'Amanda Martin', 'Christy Thomas', 'Melissa Jones', 'Juan Silva', 'Maria Oliveira', 'Isabela Santos', 'Ricardo Alves'];
  let ArrayDept = ['Vice President', 'Vice Chairman', 'CEO', 'Lead Developer', 'CTO', 'Manager', 'Logística', 'Design', 'P&D'];

  // Array de imagens usando require e .jpeg
  let ArrayImgs = [
    require('./img/img1.jpeg'),
    require('./img/img2.jpeg'),
    require('./img/img3.jpeg'),
    require('./img/img4.jpeg'),
    require('./img/img5.jpeg'),
    require('./img/img6.jpeg'),
    require('./img/img7.jpeg'),
    require('./img/img8.jpeg'),
    require('./img/img9.jpeg'),
  ];

  // Laço de repetição para montar a lista
  while (i < ArrayNames.length) {
    ScrollList = (
      <>
        {ScrollList}
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: 15,
          paddingHorizontal: 20,
          borderBottomWidth: 1,
          borderBottomColor: '#f0f0f0',
          backgroundColor: 'white'
        }}>
          {/* Imagem circular estilo avatar */}
          <Image 
            source={ArrayImgs[i]} 
            style={{ height: 50, width: 50, borderRadius: 25, backgroundColor: '#ccc' }} 
          />
          
          <View style={{ flexDirection: 'column', marginLeft: 15, flex: 1 }}>
            <Text style={{ fontSize: 18, color: '#333', fontWeight: '500' }}>
              {ArrayNames[i]}
            </Text>
            <Text style={{ fontSize: 14, color: '#888' }}>
              {ArrayDept[i]}
            </Text>
          </View>

          {/* Seta na direita (>) */}
          <Text style={{ fontSize: 20, color: '#ccc' }}>›</Text>
        </View>
      </>
    );
    i++;
  }

  return (
    <View style={{ backgroundColor: '#f5f5f5', flex: 1 }}>
      
      {/* Header Estilizado conforme a imagem (React Native Elements Logo) */}
      <View style={{
        height: 100,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
        paddingTop: 20
      }}>
        <Text style={{ fontSize: 22, fontWeight: 'bold', color: '#2c3e50' }}>REACT NATIVE</Text>
        <Text style={{ fontSize: 18, color: '#34495e', letterSpacing: 2 }}>ELEMENTS</Text>
      </View>

      {/* Menu Superior (Itens estáticos antes da lista de pessoas) */}
      <View style={{ backgroundColor: '#f0f1f3', paddingVertical: 10, paddingHorizontal: 20 }}>
        <Text style={{ color: '#8e8e93', fontWeight: 'bold' }}>CONTATOS</Text>
      </View>

      {/* ScrollView com a lista gerada pelo while */}
      <ScrollView style={{ flex: 1, backgroundColor: 'white' }}>
        {ScrollList}
      </ScrollView>

      {/* Footer com informações do autor */}
      <View style={{
        backgroundColor: '#2c3e50',
        padding: 15,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center'
      }}>
        <Text style={{ fontSize: 14, color: 'yellow' }}>{author}</Text>
        <Text style={{ fontSize: 14, color: 'white' }}>{date}</Text>
      </View>
    </View>
  );
}

export default App;