package br.ufsm.csi.BioReceitas.controller;

import br.ufsm.csi.BioReceitas.dto.CulturaRequestDTO;
import br.ufsm.csi.BioReceitas.dto.CulturaResponseDTO;
import br.ufsm.csi.BioReceitas.service.CulturaService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.util.UriComponentsBuilder;

import java.net.URI;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/culturas")
public class CulturaController {

    private final CulturaService service;

    public CulturaController(CulturaService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<CulturaResponseDTO> salvar(@RequestBody @Valid CulturaRequestDTO dto, UriComponentsBuilder uriBuilder) {
        CulturaResponseDTO response = service.salvar(dto);
        URI uri = uriBuilder.path("/culturas/{id}").buildAndExpand(response.getId()).toUri();

        return ResponseEntity.created(uri).body(response);
    }

    @GetMapping
    public ResponseEntity<List<CulturaResponseDTO>> listarTodas() {
        return ResponseEntity.ok(service.listarTodas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<CulturaResponseDTO> buscarPorId(@PathVariable UUID id) {
        return ResponseEntity.ok(service.buscarPorId(id));
    }

    @GetMapping("/buscar")
    public ResponseEntity<List<CulturaResponseDTO>> buscarPorNome(@RequestParam String nome) {
        return ResponseEntity.ok(service.buscarPorNome(nome));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CulturaResponseDTO> atualizar(@PathVariable UUID id, @RequestBody @Valid CulturaRequestDTO dto) {
        return ResponseEntity.ok(service.atualizar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable UUID id) {
        service.deletar(id);
        return ResponseEntity.noContent().build();
    }
}
