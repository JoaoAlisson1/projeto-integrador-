package br.ufsm.csi.BioReceitas.controller;

import br.ufsm.csi.BioReceitas.dto.UsuarioRequestDTO;
import br.ufsm.csi.BioReceitas.dto.UsuarioResponseDTO;
import br.ufsm.csi.BioReceitas.service.UsuarioService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/usuarios")
public class UsuarioController {

    private final UsuarioService service;

    public UsuarioController(UsuarioService service) {

        this.service = service;
    }

    @PostMapping
    public ResponseEntity<UsuarioResponseDTO> criarUsuario(@RequestBody @Valid UsuarioRequestDTO dto) {
        UsuarioResponseDTO response = service.criarUsuario(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<List<UsuarioResponseDTO>> listar() {
        return ResponseEntity.ok(service.listarUsuarios());
    }

    @GetMapping("/{uuid}")
    public ResponseEntity<UsuarioResponseDTO> buscar(@PathVariable UUID uuid) {
        return ResponseEntity.ok(service.buscarPorUuid(uuid));
    }


    @PutMapping("/{uuid}")
    public ResponseEntity<UsuarioResponseDTO> atualizar(@PathVariable UUID uuid, @RequestBody @Valid UsuarioRequestDTO dto) {

        return ResponseEntity.ok(service.atualizarUsuario(uuid, dto));
    }

    @DeleteMapping("/{uuid}")
    public ResponseEntity<Void> deletar(@PathVariable UUID uuid) {
        service.deletarUsuario(uuid);
        return ResponseEntity.noContent().build();
    }
}
