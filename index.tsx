import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View ,Image,TouchableOpacity, TextInput} from 'react-native';
import GetStarted from '../GetStarted';
import Inicio from '../Paginas/Inicio';
import PainelArtista from '../Paginas/PagsArtistas/PainelArtista';
import PerfilNoWear from '../Paginas/PagsArtistas/PerfilNoWear';
import { CaretLeftIcon , MusicNoteIcon } from 'phosphor-react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { NavigationProp, useNavigation } from '@react-navigation/native';
type RootStackParamList = {
  GetStarted: undefined;
  Logon: undefined;
  Register: undefined;
  Inicio:undefined;
  Player:undefined;
  Conta:undefined;
  PerfilArtista:undefined;
  PainelArtista:undefined;
  PerfilNoWear:undefined;
};

export default function Logon() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  return (
   <View style={styles.container}>
        
        <Image 
        style={{position:"absolute",width:"100%",height:"110%",top:-60}}
        source={require('../../../assets/fundo4.jpg')} 
        />
        <View style={styles.header} >
            <TouchableOpacity onPress={()=> navigation.goBack()} style={styles.backButton}>
                <CaretLeftIcon size={40} color="#e6eeea33" weight="fill" />
            </TouchableOpacity>
            <Image 
                style={styles.imgLogo}
                source={require('../../../assets/logos1.png')} 
            />
        </View>
        <View style={styles.viewText}>
            <View style={{flexDirection:"row",alignItems:"center",gap:10,marginBottom:10}}>
                <Text style={styles.text1}>Login</Text>
                <MusicNoteIcon size={40} color="#e6eeea" weight="fill" />
            </View>
            <View style={styles.viewInputs}>
                <TextInput placeholder="Digite seu email" style={styles.input}/>
                <TextInput placeholder="Digite seu email" style={styles.input}/>
            </View>
            <View>
                <Text style={styles.text2}>Se você não tem cadastro, clique aqui</Text>
                <Text style={styles.text2}>Se você não tem cadastro, clique aqui</Text>
            </View>
            <View style={styles.viewBtn}>
               
                <TouchableOpacity style={styles.btn1}  onPress={() => navigation.navigate('PerfilNoWear')} >
                    <Text style={styles.text1}>Register</Text>
                </TouchableOpacity>
                 <TouchableOpacity style={styles.btn2} onPress={() => navigation.navigate('Inicio')}>
                    <Text style={styles.text1}>Sign in</Text>
                </TouchableOpacity>
            </View>
        </View>
   </View>
  );
}


 export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0C0C',
    alignItems: 'center',
    //justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around', // distribui os elementos de forma limpa
    marginTop: 50,
    marginBottom: 30,
    paddingHorizontal: 20, // espaçamento lateral consistente
  },
  backButton: {
    backgroundColor: 'rgba(196, 181, 253, 0.1)', // fundo translúcido
    borderRadius: 40,
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(196, 181, 253, 0.3)',
    opacity:1.0
},
  imgLogo: {
    width: 110,
    height: 55,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#C4B5FD',
    opacity: 0.9,
    shadowColor: '#C4B5FD',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 6, // sombra Android
},
  viewText:{
    top:200,
    gap:10,
    alignItems:"center",
    paddingHorizontal:53,
  },
  
  text1: {
    color: "#DADADA",
    fontSize: 25,
    fontFamily: "GraffitiFont",
    textShadowColor: 'black',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
    fontWeight: "700",
    lineHeight: 30,
    textAlign: "center",
    
  },
  text2:{
    color:"#DADADA",
    fontSize: 12,
    fontWeight:"400",
    lineHeight: 22,
    textAlign:"center",
  },
  viewInputs:{
    gap:20,
  },
  input:{
    paddingHorizontal:10,
    width:300,
    height:60,
    borderWidth:2,
    borderColor:"#A78BFA",
    borderRadius:10,
    backgroundColor:"white",
    opacity:0.7,
    
  },
  alternative:{

  },
  viewBtn:{
    flexDirection:"row",
    gap:20,
    
  },
  btn1:{
    width:150,
    height:62,
    backgroundColor:"#A78BFA",
    borderWidth:3,
    borderColor:"silver",
    borderRadius:30,
    justifyContent:"center",
    alignItems:"center",
    marginTop:30,
    opacity:0.9,
  },
  btn2:{
    width:150,
    height:62,
    borderRadius:100,
    justifyContent:"center",
    alignItems:"center",
    marginTop:30,
  }
});