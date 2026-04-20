# Prueba Técnica - Detector de ADN Mutante

Aplicación desarrollada en **Angular** para detectar si una secuencia de ADN pertenece a un humano mutante.

## Descripción del problema

Se recibe un arreglo de strings que representa una matriz NxN con la secuencia del ADN.  
Cada letra solo puede ser una de estas bases nitrogenadas:

- `A`
- `T`
- `C`
- `G`

Un humano será considerado **mutante** si se encuentran **más de una secuencia de 4 letras iguales consecutivas** en cualquiera de estas direcciones:

- Horizontal
- Vertical
- Diagonal principal
- Diagonal inversa

## Firma esperada

```ts
isMutant(dna: string[]): boolean
```

### Ejemplo de caso mutante

```ts
const dna = [
  'ATGCGA',
  'CAGTGC',
  'TTATGT',
  'AGAAGG',
  'CCCCTA',
  'TCACTG'
];
```

Resultado esperado:
```ts
true
```

## Tecnologías utilizadas

- Angular
- Typescript
- HTML
- CSS
- Karma
- Jasmine

## Instalación del proyecto

Clona el repositorio:

```bash
git clone https://github.com/maurogebe/prueba-mutantes.git
```

Entra a la carpeta del proyecto:

```bash
cd prueba-mutantes
```

Instala las dependencias:

```bash
npm install
```

Levanta el servidor de desarrollo:

```bash
ng serve
```

Abre en el navegador:

```bash
http://localhost:4200
```

## Ejecución de pruebas

Para ejecutar las pruebas unitarias:

```bash
ng test
```

## Estructura del proyecto

```bash
src/
  app/
    pages/
      mutant-detector/
        mutant-detector.component.ts
        mutant-detector.component.html
        mutant-detector.component.css
    services/
      mutant.service.ts
      mutant.service.spec.ts
    app.component.ts
    app.component.html
    app.routes.ts
```

## Lógica de la solución

La lógica principal se encuentra en el servicio:

- mutant.service.ts

El algoritmo recorre la matriz de ADN y evalúa desde cada posición si existe una secuencia de 4 letras iguales en las siguientes direcciones:

- derecha
- abajo
- diagonal abajo-derecha
- diagonal abajo-izquierda

Si encuentra 2 o más secuencias, retorna true.

Además, la solución valida que:

- el ADN no esté vacío
- la matriz sea NxN
- solo contenga caracteres válidos (A, T, C, G)

## Complejidad

### Tiempo

El algoritmo tiene complejidad aproximada de:
```bash
O(N²)
```
Ya que recorre la matriz y evalúa un número constante de direcciones por celda.

### Espacio adicional

```bash
O(1)
```
No utiliza estructuras auxiliares grandes, solo variables de control.

## Casos contemplados

### Caso mutante

```ts
[
  'ATGCGA',
  'CAGTGC',
  'TTATGT',
  'AGAAGG',
  'CCCCTA',
  'TCACTG'
]
```

### Caso no mutante

```ts
[
  'ATGCGA',
  'CAGTAC',
  'TTATGT',
  'AGAAGG',
  'CACCTA',
  'TCACTG'
]
```

### Casos inválidos

- matriz no cuadrada
- caracteres diferentes de A, T, C, G
- arreglo vacío

## Interfaz

La aplicación incluye una pantalla que permite:

- ingresar el ADN manualmente
- cargar un ejemplo
- limpiar el formulario
- validar si el ADN pertenece o no a un mutante
- mostrar mensajes de error si el formato es inválido

## Pruebas realizadas

Se implementaron pruebas unitarias para validar:

- caso mutante
- caso no mutante
- caracteres inválidos
- estructura incorrecta del ADN


## Autor

Desarrollado por Fabian Mauricio Guerra Bedoya como solución para prueba técnica.
