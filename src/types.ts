// Primero se definen tipos

export type Rol = 'backend' | 'frontend' | 'QA' | 'PO';
export type Seniority = 'Junior' | 'Semi Senior' | 'Senior';
export type EstadoPr = 'Abierto' | ' Aprobado' | 'Rechazado' | 'Mergeado' ; 
export type TipoIssue = 'Bug' | 'Mejora' ;
export type EstadoIssue = 'Pendiente' | 'En progreso' | 'Finalizado';
export type Prioridad = 'Alta' | 'Media' | 'Baja';


//Tupla
export type Tecnologias = [string,number]


export interface Desarrollador {
    nombre: string;
    rol: Rol ;
    seniority: Seniority;
    tecnologías: Tecnologias;
    disponibilidad: boolean;
}

export interface Repositorio {
    nombre: string;
    url: string;
    ramaPrincipal: string;
    lenguajePrincipal: string;
    lineasDeCódigo: number;
}

export interface PullRequest {
    id: number;
    título: string;
    estado: EstadoPr; // abierto, aprobado, rechazado, mergeado
    autor: Desarrollador;
    reviewers: Desarrollador;
}
export interface Issue {
    id: number;
    título: string;
    tipo: string; // bug, mejora
    prioridad: Prioridad; // baja, media, alta
    estado: EstadoIssue; // abierto, en progreso, cerrado
    asignadoA: string; // nombre del desarrollador
}

export interface Proyecto {
    nombre: string;
    repositorio: string; // url del repositorio
    listaDeIssues: Issue[];
    listaDePullRequests: PullRequest[];
    equipoDeDesarrolladores: Desarrollador[];
}