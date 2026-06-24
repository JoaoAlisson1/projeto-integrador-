package br.ufsm.csi.BioReceitas.service;

import br.ufsm.csi.BioReceitas.dto.ReceitaRequestDTO;
import br.ufsm.csi.BioReceitas.dto.ReceitaResponseDTO;
import br.ufsm.csi.BioReceitas.infra.exception.RecursoNaoEncontradoException;
import br.ufsm.csi.BioReceitas.mapper.ReceitaMapper;
import br.ufsm.csi.BioReceitas.model.*;
import br.ufsm.csi.BioReceitas.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class ReceitaService {

    private final ReceitaRepository repository;
    private final UsuarioRepository usuarioRepository;
    private final CulturaRepository culturaRepository;
    private final PragaRepository pragaRepository;
    private final DoencaRepository doencaRepository;
    private final BioinsumoRepository bioinsumoRepository;

    public ReceitaService(ReceitaRepository repository, UsuarioRepository usuarioRepository,
                          CulturaRepository culturaRepository, PragaRepository pragaRepository,
                          DoencaRepository doencaRepository, BioinsumoRepository bioinsumoRepository) {
        this.repository = repository;
        this.usuarioRepository = usuarioRepository;
        this.culturaRepository = culturaRepository;
        this.pragaRepository = pragaRepository;
        this.doencaRepository = doencaRepository;
        this.bioinsumoRepository = bioinsumoRepository;
    }

    @Transactional
    public ReceitaResponseDTO salvar(ReceitaRequestDTO dto) {
        Receita receita = ReceitaMapper.toEntity(dto);

        if (dto.getUsuarioId() == null) {
            throw new IllegalArgumentException("O ID do usuário autor é obrigatório.");
        }
        Usuario autor = usuarioRepository.findUsuarioById(dto.getUsuarioId())
                .orElseThrow(() -> new RecursoNaoEncontradoException("Usuário autor não encontrado"));
        receita.setUsuario(autor);

        receita.setCulturas(culturaRepository.findAllById(dto.getIdsCulturas()));
        receita.setPragas(pragaRepository.findAllById(dto.getIdsPragas()));
        receita.setDoencas(doencaRepository.findAllById(dto.getIdsDoencas()));

        if (dto.getBioinsumos() != null) {
            List<ReceitaBioinsumo> itens = dto.getBioinsumos().stream().map(itemDto -> {
                Bioinsumo bio = bioinsumoRepository.findById(itemDto.getIdBioinsumo())
                        .orElseThrow(() -> new RecursoNaoEncontradoException("Bioinsumo não encontrado: " + itemDto.getIdBioinsumo()));

                ReceitaBioinsumo item = new ReceitaBioinsumo();
                item.setBioinsumo(bio);
                item.setQuantidade(itemDto.getQuantidade());
                item.setUnidade(itemDto.getUnidade());
                item.setReceita(receita);
                return item;
            }).collect(Collectors.toList());

            receita.setBioinsumos(itens);
        }

        return ReceitaMapper.toDTO(repository.save(receita));
    }

    public List<ReceitaResponseDTO> listarTodas() {
        return ReceitaMapper.toDTOList(repository.findAll());
    }

    public ReceitaResponseDTO buscarPorId(UUID id) {
        return repository.findById(id)
                .map(ReceitaMapper::toDTO)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Receita não encontrada"));
    }

    public List<ReceitaResponseDTO> buscarPorNome(String nome) {
        List<Receita> receitas = repository.findByNomeContainingIgnoreCase(nome);
        return ReceitaMapper.toDTOList(receitas);
    }

    @Transactional
    public ReceitaResponseDTO atualizar(UUID id, ReceitaRequestDTO dto) {
        Receita receita = repository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Receita não encontrada com o ID: " + id));

        // Valida apenas se quem edita é um usuário real do sistema
        usuarioRepository.findUsuarioById(dto.getUsuarioId())
                .orElseThrow(() -> new RecursoNaoEncontradoException("Usuário de requisição não encontrado."));

        receita.setNome(dto.getNome());
        receita.setDescricao(dto.getDescricao());
        receita.setModoAplicacao(dto.getModoAplicacao());
        receita.setModoPreparo(dto.getModoPreparo());
        receita.setIntervaloAplicacao(dto.getIntervaloAplicacao());
        receita.setObservacoes(dto.getObservacoes());
        receita.setStatusReceita(dto.getStatusReceita());

        receita.setCulturas(dto.getIdsCulturas() == null || dto.getIdsCulturas().isEmpty()
                ? new ArrayList<>()
                : culturaRepository.findAllById(dto.getIdsCulturas()));

        receita.setPragas(dto.getIdsPragas() == null || dto.getIdsPragas().isEmpty()
                ? new ArrayList<>()
                : pragaRepository.findAllById(dto.getIdsPragas()));

        receita.setDoencas(dto.getIdsDoencas() == null || dto.getIdsDoencas().isEmpty()
                ? new ArrayList<>()
                : doencaRepository.findAllById(dto.getIdsDoencas()));

        receita.getBioinsumos().clear();

        if (dto.getBioinsumos() != null) {
            List<ReceitaBioinsumo> novosBioinsumos = dto.getBioinsumos().stream().map(itemDto -> {
                Bioinsumo bio = bioinsumoRepository.findById(itemDto.getIdBioinsumo())
                        .orElseThrow(() -> new RecursoNaoEncontradoException("Bioinsumo não encontrado: " + itemDto.getIdBioinsumo()));

                ReceitaBioinsumo item = new ReceitaBioinsumo();
                item.setReceita(receita);
                item.setBioinsumo(bio);
                item.setQuantidade(itemDto.getQuantidade());
                item.setUnidade(itemDto.getUnidade());
                return item;
            }).collect(Collectors.toList());

            receita.getBioinsumos().addAll(novosBioinsumos);
        }

        return ReceitaMapper.toDTO(repository.save(receita));
    }

    @Transactional
    public void deletar(UUID id, UUID usuarioIdSolicitante) {
        Receita receita = repository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Receita não encontrada"));

        // Garante que quem exclui é um usuário válido
        usuarioRepository.findUsuarioById(usuarioIdSolicitante)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Usuário solicitante não encontrado."));

        repository.delete(receita);
    }
}