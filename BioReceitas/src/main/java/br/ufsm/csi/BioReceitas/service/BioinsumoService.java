package br.ufsm.csi.BioReceitas.service;

import br.ufsm.csi.BioReceitas.dto.BioinsumoRequestDTO;
import br.ufsm.csi.BioReceitas.dto.BioinsumoResponseDTO;
import br.ufsm.csi.BioReceitas.infra.exception.RecursoNaoEncontradoException;
import br.ufsm.csi.BioReceitas.mapper.BioinsumoMapper;
import br.ufsm.csi.BioReceitas.model.Bioinsumo;
import br.ufsm.csi.BioReceitas.repository.BioinsumoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class BioinsumoService {

    private final BioinsumoRepository repository;

    public BioinsumoService(BioinsumoRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public BioinsumoResponseDTO salvar(BioinsumoRequestDTO dto) {
        Bioinsumo bioinsumo = BioinsumoMapper.toEntity(dto);
        return BioinsumoMapper.toDTO(repository.save(bioinsumo));
    }

    public List<BioinsumoResponseDTO> listarTodos() {
        return BioinsumoMapper.toDTOList(repository.findAll());
    }

    public BioinsumoResponseDTO buscarPorId(UUID id) {
        return repository.findById(id)
                .map(BioinsumoMapper::toDTO)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Bioinsumo não encontrado com o ID: " + id));
    }

    public List<BioinsumoResponseDTO> buscarPorNome(String nome) {
        return BioinsumoMapper.toDTOList(repository.findByNomeContainingIgnoreCase(nome));
    }

    public List<BioinsumoResponseDTO> buscarPorTipo(String tipo) {
        return BioinsumoMapper.toDTOList(repository.findByTipoIgnoreCase(tipo));
    }

    @Transactional
    public BioinsumoResponseDTO atualizar(UUID id, BioinsumoRequestDTO dto) {
        Bioinsumo bioinsumoExistente = repository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Bioinsumo não encontrado para atualização."));

        bioinsumoExistente.setNome(dto.getNome());
        bioinsumoExistente.setDescricao(dto.getDescricao());
        bioinsumoExistente.setTipo(dto.getTipo());

        return BioinsumoMapper.toDTO(repository.save(bioinsumoExistente));
    }

    @Transactional
    public void deletar(UUID id) {
        if (!repository.existsById(id)) {
            throw new RecursoNaoEncontradoException("Não é possível deletar: Bioinsumo não encontrado.");
        }

        repository.deleteById(id);
    }
}
