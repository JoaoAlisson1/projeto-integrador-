package br.ufsm.csi.BioReceitas.service;

import br.ufsm.csi.BioReceitas.dto.CulturaRequestDTO;
import br.ufsm.csi.BioReceitas.dto.CulturaResponseDTO;
import br.ufsm.csi.BioReceitas.infra.exception.RecursoNaoEncontradoException;
import br.ufsm.csi.BioReceitas.mapper.CulturaMapper;
import br.ufsm.csi.BioReceitas.model.Cultura;
import br.ufsm.csi.BioReceitas.repository.CulturaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class CulturaService {

    private final CulturaRepository repository;

    public CulturaService(CulturaRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public CulturaResponseDTO salvar(CulturaRequestDTO dto) {
        Cultura cultura = CulturaMapper.toEntity(dto);
        return CulturaMapper.toDTO(repository.save(cultura));
    }

    public List<CulturaResponseDTO> listarTodas() {

        return repository.findAll().stream().map(CulturaMapper::toDTO).collect(Collectors.toList());
    }

    public CulturaResponseDTO buscarPorId(UUID id) {

        return repository.findById(id).map(CulturaMapper::toDTO).orElseThrow(() -> new RecursoNaoEncontradoException("Cultura não encontrada."));
    }

    public List<CulturaResponseDTO> buscarPorNome(String nome) {

        List<Cultura> culturas = repository.findByNomeContainingIgnoreCase(nome);

        // Converte a lista de entidades para uma lista de DTOs
        return culturas.stream().map(CulturaMapper::toDTO).collect(Collectors.toList());
    }

    @Transactional
    public CulturaResponseDTO atualizar(UUID id, CulturaRequestDTO dto) {
        return repository.findById(id).map(cultura -> {
            cultura.setNome(dto.getNome());
            cultura.setNomeCientifico(dto.getNomeCientifico());
            cultura.setCategoria(dto.getCategoria());
            return CulturaMapper.toDTO(repository.save(cultura));
        })
                .orElseThrow(() -> new RecursoNaoEncontradoException("Cultura não encontrada com o ID: " + id));
    }

    @Transactional
    public void deletar(UUID id) {
        if (!repository.existsById(id)) {
            throw new RecursoNaoEncontradoException("Cultura não encontrada.");
        }
        repository.deleteById(id);
    }
}
