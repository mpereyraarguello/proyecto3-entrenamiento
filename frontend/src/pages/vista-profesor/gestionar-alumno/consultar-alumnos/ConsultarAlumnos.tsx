import { useNavigate } from 'react-router-dom';
import { PaginaConsulta } from '../../consulta-comun/PaginaConsulta';
import { ResultadoConsulta } from '../../consulta-comun/ResultadoConsulta';
import { useConsultarAlumnos } from './hooks/useConsultarAlumnos';
import { FiltrosAlumnos } from './components/FiltrosAlumnos';
import { TablaAlumnos } from './components/TablaAlumnos';

interface Props {
  onVerPerfil?: (id: string) => void;
}

export const ConsultarAlumnos = ({ onVerPerfil }: Props) => {
  const navigate = useNavigate();
  const consulta = useConsultarAlumnos();

  const verPerfil = onVerPerfil ?? ((id: string) => navigate(`/profesor/alumnos/${id}`));

  return (
    <PaginaConsulta
      titulo="Consultar Alumnos"
      subtitulo="Busca y filtra por los alumnos registrados en el gimnasio."
    >
      <FiltrosAlumnos
        termino={consulta.termino}
        estado={consulta.estado}
        onCambiarTermino={consulta.setTermino}
        onCambiarEstado={consulta.setEstado}
        onBuscar={consulta.buscar}
      />

      <ResultadoConsulta
        cargando={consulta.cargando}
        error={consulta.error}
        vacio={consulta.alumnos.length === 0}
        tituloVacio="No se encontraron alumnos."
        onReintentar={consulta.buscar}
      >
        <TablaAlumnos alumnos={consulta.alumnos} onVerPerfil={verPerfil} />
      </ResultadoConsulta>
    </PaginaConsulta>
  );
};