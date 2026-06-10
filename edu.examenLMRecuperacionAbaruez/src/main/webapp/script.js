/**
 * clase del proyecto para obtener las distintas variables de los examenes
 */


class examen {
	constructor(asignatura,comentario,duracion,fecha,presentados,suspendidos){
		this.asignatura=asignatura
		this.comentario=comentario;
		this.duracion=duracion;
		this.fecha=fecha;
		this.presentados=presentados;
		this.suspendidos=suspendidos;
		
		
		
	}
	
}
//ARRAY GLOBAL DE LA FUNCION JUNTO A CARGADO DE MEMORIA
let arrayExamenes =  JSON.parse(localStorage.getItem("examenes")) || [];


let botonEnviar = document.querySelector(".add-button");
botonEnviar.addEventListener("click", function (e){
	
	
	let asignatura = document.getElementById("asignaturaExamen").value;
	let comentario = document.getElementById("comentarioExamen").value;
	let duracion = document.getElementById("duracionExamen").value;
	let fecha = document.getElementById("fechaExamen").value;
	let presentados = 0;
	let suspendidos = 0;
	if(!asignatura || !comentario || !duracion || !fecha){
		alert("rellene todos los campos");
		return;
	}
	
	let nuevoExamen= new examen(asignatura,comentario,duracion,fecha,presentados,suspendidos);
					
					
					arrayExamenes.push(nuevoExamen);
					console.log(nuevoExamen); 
					escribirTabla();
					guardarEnMemoria();
		
	

	
	
	
})






function escribirTabla(arrayPintar = arrayExamenes){
	let sumaTotal = 0;
	let escritura = document.getElementById("cuerpo-tabla");
	escritura.innerHTML="";

	arrayPintar.forEach(function(examenActual){
		let fila = document.createElement("tr");
		
		let zonaAsignatura = document.createElement("td");
		let zonaComentario = document.createElement("td");
		let zonaDuracion =  document.createElement("td");
		let zonaFecha =  document.createElement("td");
		let zonaPresentados =  document.createElement("td");
		let zonaSuspendidos =  document.createElement("td");
		
		zonaAsignatura.textContent=examenActual.asignatura;
		zonaComentario.textContent=examenActual.comentario;
		zonaDuracion.textContent=examenActual.duracion;
		zonaFecha.textContent=examenActual.fecha;
		zonaPresentados.textContent=examenActual.presentados;
		zonaSuspendidos.textContent=examenActual.suspendidos;
		
		fila.appendChild(zonaAsignatura);
		fila.appendChild(zonaComentario);
		fila.appendChild(zonaDuracion);
		fila.appendChild(zonaFecha);
		fila.appendChild(zonaPresentados);
		fila.appendChild(zonaSuspendidos);
				
		
		
		
		/*
		*funcionamiento para el boton de modifical presentados(no mas de 30 entre pres y sus) 
		*/
		let hoy2 = new Date();
			let fechaExamen2 =new Date (examenActual.fecha);
			if(hoy2.getTime() >= fechaExamen2.getTime()){
		let botonPresentados = document.createElement("button");
	if(botonPresentados){
		fila.appendChild(botonPresentados);
				
				escritura.appendChild(fila);

		
	}

		botonPresentados.textContent="MOD PRESENTADOS";
		botonPresentados.addEventListener("click",function(e){
			let presentados = prompt("cuantos se han presentado");
			arrayExamenes.forEach(function(examenActual){
			let sumaTotal = Number(presentados) + Number(examenActual.suspendidos);
					if(sumaTotal > 30){
						alert("no puede ser mayor que 30 en total");
						return;
					}
					examenActual.presentados = presentados;
					console.log("cambiado correctamente a" +examenActual.presentados);
					examenActual.presentados = presentados;
					zonaPresentados.textContent=presentados;
					
					})
			
			
			
		
		
		
	})
	
	}
	/*
	*FUNCIONAMIENTO DEL BOTON DE MODIFICACION DE SUSPENSOS
	*/
	
	
	let hoy = new Date();
	let fechaExamen =new Date (examenActual.fecha);
	if(hoy.getTime() >= fechaExamen.getTime()){
		let botonSuspendidos = document.createElement("button");
				if(botonSuspendidos){
					fila.appendChild(botonSuspendidos);
							
							escritura.appendChild(fila);

					
				}
					botonSuspendidos.textContent="MOD SUSPENDIDOS";
					botonSuspendidos.addEventListener("click",function(e){
						let suspendidos = prompt("cuantos han suspendido");
						
					 sumaTotal = Number(suspendidos) + Number(examenActual.presentados);
					if(sumaTotal > 30){
						alert("no puede ser mayor que 30 en total");
						return;
					}
					examenActual.suspendidos = suspendidos;
					console.log("cambiado correctamente a" +examenActual.suspendidos);
					guardarEnMemoria();
					examenActual.suspendidos = suspendidos;
					zonaSuspendidos.textContent=suspendidos;
			
			
			
			
			})	
		
	}
	
	
	
	/*
	*Funcionamiento completo de eliminacion mediante parametro
	*/
	let botonEliminar = document.createElement("button");
	if(botonEliminar){
		fila.appendChild(botonEliminar);
		escritura.appendChild(fila);
	}
	botonEliminar.textContent="ELIMINAR";
	
	botonEliminar.addEventListener("click", function (e){
		let indiceELiminar =-1;
	arrayExamenes.forEach(function(examenActual, posicion){
		let fecha = prompt ("ponga la fecha del examen de esta forma AAAA-MM-DD");
		if(fecha === examenActual.fecha){
			indiceELiminar = posicion;
		}
		if(indiceELiminar!=-1){
						arrayExamenes.splice(indiceELiminar,1);
						alert("examen de "+examenActual.asignatura+ "borrado");
						escribirTabla(arrayExamenes);
						guardarEnMemoria();
					}
					else{
						alert("fecha incorrecta");
						return;
					}
			
		
		
		
		
	})
		
		
	})
	
	
	
	})
	
}


function botonProximosF(){
	let hoy = new Date()
	hoy.setHours(0,0,0,0);
	arrayExamenes.filter(function(examenActual){
		let fechaExamen = new Date(examenActual.fecha);
		fechaExamen.setHours(0,0,0,0);
		
		let diffMili = fechaExamen.getTime() - hoy.getTime();
		let dias = diffMili / (1000*60*60*24);
		if(dias <=7){
			escribirTabla();
		}
	})
	
}

/*function botonRecientesF(){
	let arrayAux = [];
	arrayExamenes.filter(function(examenActual){
	let fechaNew = new Date(examenActual.fecha);
	arrayExamenes.sort(a,b{
		a.lenght - b.lenght
		
	)}	
		
		
	})
	}
	*/
	


let botonTodos = document.querySelector(".add-button1");
botonTodos.addEventListener("click", function(e){
	escribirTabla(arrayExamenes)
	
	
})

let botonProximos = document.querySelector(".add-button2");
botonProximos.addEventListener("click", function (e){
	botonProximosF();
	
	
})
let botonRecientes = document.querySelector(".add-button3");
botonRecientes.addEventListener("click", function (e){
	botonRecientesF();
	
	
})


function fechaDisponible(){
	
}


/**
 * Funcion que ejecuta la accion de gaurdar en la memoria para mantener datos
 */
function guardarEnMemoria(){
	localStorage.setItem("examenes",JSON.stringify(arrayExamenes));
}