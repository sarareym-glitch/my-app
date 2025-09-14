'use client'

import Profile from "../componentes/Profile";

export default function Home() {

 const users = [
  {
    'name': 'Luciano',
    'lastName': 'Rojas',
    'id': '123456',
    'img': 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD...', 
    'comentarios': ['hola', 'soy un comentario']
  },
  {
    'name': 'Juanes',
    'lastName': 'Aponte',
    'id': '654321',
    'img': 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD...', 
    'comentarios': ['me gusta programar', 'este es mi segundo comentario']
  },
  {
    'name': 'Sara',
    'lastName': 'Rey',
    'id': '987654',
    'img': 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD...', 
    'comentarios': ['hola a todos', 'comentando por aquí']
  },
  {
    'name': 'Luis',
    'lastName': 'Martinez',
    'id': '112233',
    'img': 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD...', 
    'comentarios': ['primer comentario', 'segundo comentario', 'otro comentario más']
  }
 ]
}