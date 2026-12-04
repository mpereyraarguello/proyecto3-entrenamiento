import { ApiService } from "./ApiService";


export const createCrudService = <T>(baseEndpoint: string) => ({
  
  // GET /api/exercises
  obtenerTodos: (filtros?: any): Promise<T[]> => 
    ApiService.get(`/${baseEndpoint}`, filtros),

  // GET /api/exercises/:id
  obtenerPorId: (id: string | number): Promise<T> => 
    ApiService.get(`/${baseEndpoint}/${id}`),

  // POST /api/exercises
  crear: (payload: Partial<T>): Promise<T> => 
    ApiService.post(`/${baseEndpoint}`, payload),

  // PUT /api/exercises/:id
  actualizar: (id: string | number, payload: Partial<T>): Promise<T> => 
    ApiService.put(`/${baseEndpoint}/${id}`, payload),

  // PATCH /api/exercises/:id
  patch: (id: string | number, payload: Partial<T>): Promise<T> => 
    ApiService.patch(`/${baseEndpoint}/${id}`, payload),

  // DELETE /api/exercises/:id
  eliminar: (id: string | number, usuarioId?: number): Promise<void> => 
    ApiService.delete(`/${baseEndpoint}/${id}`, usuarioId),
});