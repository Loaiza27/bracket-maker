# 🏆 BracketMaker

Generador interactivo de llaves y torneos de eliminación directa construido con **React**, **Vite** y **Tailwind CSS**.

## Características

- **Generación automática de brackets:** mezcla aleatoriamente a los participantes (4, 8 o 16 equipos/jugadores) con algoritmo Fisher-Yates y arma todas las rondas hasta la **Gran Final**.
- **Avance interactivo por clics:** selecciona el ganador de cada partido para promoverlo automáticamente a la siguiente ronda.
- **Reajuste limpio:** si cambias el ganador de un partido anterior, limpia el avance futuro de esa llave para evitar inconsistencias y muestra el banner del **Campeón**.
- **Gestión rápida de participantes:** agrega nuevos equipos/jugadores, elimina cualquiera con un clic o limpia el tablero.

## Ejecución en local

```bash
npm install
npm run dev