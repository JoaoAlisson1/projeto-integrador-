package br.ufsm.csi.BioReceitas.service;

import br.ufsm.csi.BioReceitas.dto.DoencaRequestDTO;
import br.ufsm.csi.BioReceitas.dto.DoencaResponseDTO;
import br.ufsm.csi.BioReceitas.infra.exception.RecursoNaoEncontradoException;
import br.ufsm.csi.BioReceitas.mapper.DoencaMapper;
import br.ufsm.csi.BioReceitas.model.Doenca;
import br.ufsm.csi.BioReceitas.repository.DoencaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class DoencaService {

    private final DoencaRepository repository;

    public DoencaService(DoencaRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public DoencaResponseDTO salvar(DoencaRequestDTO dto) {
        Doenca doenca = DoencaMapper.toEntity(dto);
        return DoencaMapper.toDTO(repository.save(doenca));
    }

    public List<DoencaResponseDTO> listarTodas() {
        return DoencaMapper.toDTOList(repository.findAll());
    }

    public DoencaResponseDTO buscarPorId(UUID id) {
        return repository.findById(id)
                .map(DoencaMapper::toDTO).orElseThrow(() -> new RecursoNaoEncontradoException("Doença não encontrada com o ID: " + id));
    }

    public List<DoencaResponseDTO> buscarPorNome(String nome) {
        return DoencaMapper.toDTOList(repository.findByNomeContainingIgnoreCase(nome));
    }

    public List<DoencaResponseDTO> buscarPorAgenteCausal(String agente) {
        return DoencaMapper.toDTOList(repository.findByAgenteCausalContainingIgnoreCase(agente));
    }

    @Transactional
    public DoencaResponseDTO atualizar(UUID id, DoencaRequestDTO dto) {
        Doenca doencaExistente = repository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Doença não encontrada para atualização."));

        doencaExistente.setNome(dto.getNome());
        doencaExistente.setAgenteCausal(dto.getAgenteCausal());
        doencaExistente.setDescricao(dto.getDescricao());

        return DoencaMapper.toDTO(repository.save(doencaExistente));
    }

    @Transactional
    public void deletar(UUID id) {
        if (!repository.existsById(id)) {
            throw new RecursoNaoEncontradoException("Não é possível deletar: Doença não encontrada.");
        }
        repository.deleteById(id);
    }
}
