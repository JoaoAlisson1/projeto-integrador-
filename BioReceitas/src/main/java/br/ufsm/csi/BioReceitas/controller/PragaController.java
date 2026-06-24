package br.ufsm.csi.BioReceitas.controller;

import br.ufsm.csi.BioReceitas.dto.PragaRequestDTO;
import br.ufsm.csi.BioReceitas.dto.PragaResponseDTO;
import br.ufsm.csi.BioReceitas.service.PragaService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.util.UriComponentsBuilder;

import java.net.URI;
import java.util.List;
import java.util.UUID;


@RestController
@RequestMapping("/pragas")
public class PragaController {

    private final PragaService service;

    public PragaController(PragaService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<PragaResponseDTO> salvar(@RequestBody @Valid PragaRequestDTO dto, UriComponentsBuilder uriBuilder) {
        PragaResponseDTO response = service.salvar(dto);
        URI uri = uriBuilder.path("/pragas/{id}").buildAndExpand(response.getId()).toUri();

        return ResponseEntity.created(uri).body(response);
    }

    @GetMapping
    public ResponseEntity<List<PragaResponseDTO>> listarTodas() {

        return ResponseEntity.ok(service.listarTodas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PragaResponseDTO> buscarPorId(@PathVariable UUID id) {
        return ResponseEntity.ok(service.buscarPorId(id));
    }

    @GetMapping("/buscar-nome")
    public ResponseEntity<List<PragaResponseDTO>> buscarPorNome(@RequestParam String nome) {
        return ResponseEntity.ok(service.buscarPorNome(nome));
    }

    @GetMapping("/buscar-tipo")
    public ResponseEntity<List<PragaResponseDTO>> buscarPorTipo(@RequestParam String tipo) {
        return ResponseEntity.ok(service.buscarPorTipo(tipo));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PragaResponseDTO> atualizar(@PathVariable UUID id, @RequestBody @Valid PragaRequestDTO dto) {
        return ResponseEntity.ok(service.atualizar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable UUID id) {
        service.deletar(id);
        return ResponseEntity.noContent().build();
    }
}
