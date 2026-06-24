package br.ufsm.csi.BioReceitas.service;

import br.ufsm.csi.BioReceitas.dto.PragaRequestDTO;
import br.ufsm.csi.BioReceitas.dto.PragaResponseDTO;
import br.ufsm.csi.BioReceitas.infra.exception.RecursoNaoEncontradoException;
import br.ufsm.csi.BioReceitas.mapper.PragaMapper;
import br.ufsm.csi.BioReceitas.model.Praga;
import br.ufsm.csi.BioReceitas.repository.PragaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class PragaService {

    private final PragaRepository repository;

    public PragaService(PragaRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public PragaResponseDTO salvar(PragaRequestDTO dto) {
        Praga praga = PragaMapper.toEntity(dto);
        return PragaMapper.toDTO(repository.save(praga));
    }

    public List<PragaResponseDTO> listarTodas() {
        return PragaMapper.toDTOList(repository.findAll());
    }

    public PragaResponseDTO buscarPorId(UUID id) {
        return repository.findById(id)
                .map(PragaMapper::toDTO)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Praga não encontrada com o ID: " + id));
    }

    public List<PragaResponseDTO> buscarPorNome(String nome) {
        return PragaMapper.toDTOList(repository.findByNomeContainingIgnoreCase(nome));
    }

    public List<PragaResponseDTO> buscarPorTipo(String tipo) {
        return PragaMapper.toDTOList(repository.findByTipoIgnoreCase(tipo));
    }

    @Transactional
    public PragaResponseDTO atualizar(UUID id, PragaRequestDTO dto) {
        Praga pragaExistente = repository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Praga não encontrada para atualização."));

        pragaExistente.setNome(dto.getNome());
        pragaExistente.setNomeCientifico(dto.getNomeCientifico());
        pragaExistente.setTipo(dto.getTipo());

        return PragaMapper.toDTO(repository.save(pragaExistente));
    }

    @Transactional
    public void deletar(UUID id) {
        if (!repository.existsById(id)) {
            throw new RecursoNaoEncontradoException("Não é possível deletar: Praga não encontrada.");
        }
        repository.deleteById(id);
    }
}
