import Image from "next/image";

export default function Home() {

  const name = "Sara";
  var num = 1;

  function suma(a,b){
  }
    const resta =() => {}
    suma(1,2)
  
    const nums = [1,2,3,4]
    resta()

    const personas=[{"nombre":"Sara","apellido":"Rey"},{"nombre":"Juanes","apellido":"Aponte"}]

    const animales= [
      {
        "nombre":"Tommy",
        "raza":"Labrador",
        "categoría":"",
        "nombre": "",
        "clasificación": 1
      },
    {
      "nombre":"Channel",
        "raza":"Bulldog Francés",
        "categoría":"",
        "nombre": "",
        "clasificación": 1
    },
     {
      "nombre":"Tom",
        "raza":"Pitbull",
        "categoría":"",
        "nombre": "",
        "clasificación": 1
    }
]
  return (
    <div>
      <p className="text-blue-100">hola</p>
      <h1>Holis</h1>

    <img src= 'https://i.scdn.co/image/ab67616d0000b273ee67e1ebdbc7a30772972a48'></img>

    {num}
    <p>{1+2}</p>
    <h2>{name}</h2>
    {
      nums.map((v, i) => (
        <h1 key={i}>{v}</h1>
      ))
    }
    {
    personas.map((v, i)=>(
    <h2 key={i}>{i},{v.apellido}</h2>
      ))
   }
   {
    personas.map((v, i)=>(
      <h2 key={i}>{v.nombre}</h2>
    ))
   }
   {
    animales.map((animal, i)=>(
      <h1 key={i}>{animal.nombre}-{animal.raza}</h1>
    ))
   }
    
    </div>
  );
}



