package br.ufsm.csi.BioReceitas.controller;

import br.ufsm.csi.BioReceitas.dto.BioinsumoRequestDTO;
import br.ufsm.csi.BioReceitas.dto.BioinsumoResponseDTO;
import br.ufsm.csi.BioReceitas.service.BioinsumoService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.util.UriComponentsBuilder;

import java.net.URI;
import java.util.List;
import java.util.UUID;


@RestController
@RequestMapping("/bioinsumos")
public class BioinsumoController {

    private final BioinsumoService service;

    public BioinsumoController(BioinsumoService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<BioinsumoResponseDTO> salvar(@RequestBody @Valid BioinsumoRequestDTO dto, UriComponentsBuilder uriBuilder) {
        BioinsumoResponseDTO response = service.salvar(dto);
        URI uri = uriBuilder.path("/bioinsumos/{id}").buildAndExpand(response.getId()).toUri();
        return ResponseEntity.created(uri).body(response);
    }

    @GetMapping
    public ResponseEntity<List<BioinsumoResponseDTO>> listarTodos() {
        return ResponseEntity.ok(service.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<BioinsumoResponseDTO> buscarPorId(@PathVariable UUID id) {
        return ResponseEntity.ok(service.buscarPorId(id));
    }

    @GetMapping("/buscar-nome")
    public ResponseEntity<List<BioinsumoResponseDTO>> buscarPorNome(@RequestParam String nome) {
        return ResponseEntity.ok(service.buscarPorNome(nome));
    }

    @GetMapping("/buscar-tipo")
    public ResponseEntity<List<BioinsumoResponseDTO>> buscarPorTipo(@RequestParam String tipo) {
        return ResponseEntity.ok(service.buscarPorTipo(tipo));
    }

    @PutMapping("/{id}")
    public ResponseEntity<BioinsumoResponseDTO> atualizar(@PathVariable UUID id, @RequestBody @Valid BioinsumoRequestDTO dto) {
        return ResponseEntity.ok(service.atualizar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable UUID id) {
        service.deletar(id);
        return ResponseEntity.noContent().build();
    }
}
