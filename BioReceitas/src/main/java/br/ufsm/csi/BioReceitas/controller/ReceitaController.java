package br.ufsm.csi.BioReceitas.controller;

import br.ufsm.csi.BioReceitas.dto.ReceitaRequestDTO;
import br.ufsm.csi.BioReceitas.dto.ReceitaResponseDTO;
import br.ufsm.csi.BioReceitas.service.ReceitaService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.util.UriComponentsBuilder;

import java.net.URI;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/receitas")
public class ReceitaController {

    private final ReceitaService service;

    public ReceitaController(ReceitaService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<ReceitaResponseDTO> salvar(@RequestBody @Valid ReceitaRequestDTO dto, UriComponentsBuilder uriBuilder) {
        // O dto traz o usuarioId interno para vincular quem cadastrou a receita
        ReceitaResponseDTO response = service.salvar(dto);
        URI uri = uriBuilder.path("/receitas/{id}").buildAndExpand(response.getId()).toUri();
        return ResponseEntity.created(uri).body(response);
    }

    @GetMapping
    public ResponseEntity<List<ReceitaResponseDTO>> listarTodas() {
        return ResponseEntity.ok(service.listarTodas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ReceitaResponseDTO> buscarPorId(@PathVariable UUID id) {
        return ResponseEntity.ok(service.buscarPorId(id));
    }

    @GetMapping("/buscar-nome")
    public ResponseEntity<List<ReceitaResponseDTO>> buscarPorNome(@RequestParam String nome) {
        return ResponseEntity.ok(service.buscarPorNome(nome));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ReceitaResponseDTO> atualizar(@PathVariable UUID id, @RequestBody @Valid ReceitaRequestDTO dto) {
        // Atualiza a receita diretamente (o Service apenas checa se o usuarioId existe no sistema)
        ReceitaResponseDTO response = service.atualizar(id, dto);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable UUID id, @RequestParam UUID usuarioId) {
        // Remove a receita de forma direta (o Service apenas valida se quem solicita é um usuário ativo)
        service.deletar(id, usuarioId);
        return ResponseEntity.noContent().build();
    }
}