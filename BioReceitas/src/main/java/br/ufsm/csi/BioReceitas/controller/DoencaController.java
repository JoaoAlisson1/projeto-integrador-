package br.ufsm.csi.BioReceitas.controller;

import br.ufsm.csi.BioReceitas.dto.DoencaRequestDTO;
import br.ufsm.csi.BioReceitas.dto.DoencaResponseDTO;
import br.ufsm.csi.BioReceitas.service.DoencaService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.util.UriComponentsBuilder;

import java.net.URI;
import java.util.List;
import java.util.UUID;


@RestController
@RequestMapping("/doencas")
public class DoencaController {

    private final DoencaService service;

    public DoencaController(DoencaService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<DoencaResponseDTO> salvar(@RequestBody @Valid DoencaRequestDTO dto, UriComponentsBuilder uriBuilder) {
        DoencaResponseDTO response = service.salvar(dto);
        URI uri = uriBuilder.path("/doencas/{id}").buildAndExpand(response.getId()).toUri();
        return ResponseEntity.created(uri).body(response);
    }

    @GetMapping
    public ResponseEntity<List<DoencaResponseDTO>> listarTodas() {
        return ResponseEntity.ok(service.listarTodas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<DoencaResponseDTO> buscarPorId(@PathVariable UUID id) {
        return ResponseEntity.ok(service.buscarPorId(id));
    }

    @GetMapping("/buscar-nome")
    public ResponseEntity<List<DoencaResponseDTO>> buscarPorNome(@RequestParam String nome) {
        return ResponseEntity.ok(service.buscarPorNome(nome));
    }

    @GetMapping("/buscar-agente")
    public ResponseEntity<List<DoencaResponseDTO>> buscarPorAgente(@RequestParam String agente) {
        return ResponseEntity.ok(service.buscarPorAgenteCausal(agente));
    }

    @PutMapping("/{id}")
    public ResponseEntity<DoencaResponseDTO> atualizar(@PathVariable UUID id, @RequestBody @Valid DoencaRequestDTO dto) {
        return ResponseEntity.ok(service.atualizar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable UUID id) {
        service.deletar(id);
        return ResponseEntity.noContent().build();
    }
}
