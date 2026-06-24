package br.ufsm.csi.BioReceitas.service;

import br.ufsm.csi.BioReceitas.dto.LoginRequestDTO; // 🟢 Certifique-se de importar o seu DTO de login
import br.ufsm.csi.BioReceitas.dto.UsuarioRequestDTO;
import br.ufsm.csi.BioReceitas.dto.UsuarioResponseDTO;
import br.ufsm.csi.BioReceitas.infra.exception.EmailJaCadastradoException;
import br.ufsm.csi.BioReceitas.infra.exception.RecursoNaoEncontradoException;
import br.ufsm.csi.BioReceitas.mapper.UsuarioMapper;
import br.ufsm.csi.BioReceitas.model.Usuario;
import br.ufsm.csi.BioReceitas.repository.UsuarioRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class UsuarioService {

    private final UsuarioRepository repository;

    public UsuarioService(UsuarioRepository repository) {
        this.repository = repository;
    }

    public UsuarioResponseDTO realizarLogin(LoginRequestDTO dto) {
        //  Busca o usuário pelo e-mail
        Usuario usuario = repository.findByEmail(dto.getEmail())
                .orElseThrow(() -> new RecursoNaoEncontradoException("E-mail ou senha incorretos."));

        //  Compara a senha
        if (!usuario.getSenha().equals(dto.getSenha())) {
            throw new IllegalArgumentException("E-mail ou senha incorretos.");
        }

        return UsuarioMapper.toDTO(usuario);
    }

    public UsuarioResponseDTO criarUsuario(UsuarioRequestDTO dto) {

        if (repository.existsByEmail(dto.getEmail())) {
            throw new EmailJaCadastradoException("E-mail já cadastrado.");
        }

        Usuario usuario = UsuarioMapper.toEntity(dto);

        usuario = repository.save(usuario);

        return UsuarioMapper.toDTO(usuario);
    }

    public List<UsuarioResponseDTO> listarUsuarios() {

        return repository.findAll().stream().map(UsuarioMapper::toDTO).toList();
    }

    public UsuarioResponseDTO buscarPorUuid(UUID uuid) {

        Usuario usuario = repository.findUsuarioById(uuid)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Usuário não encontrado."));

        return UsuarioMapper.toDTO(usuario);
    }

    @Transactional
    public UsuarioResponseDTO atualizarUsuario(UUID uuid, UsuarioRequestDTO dto) {

        Usuario usuario = repository.findUsuarioById(uuid)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Usuário não encontrado."));

        if (repository.existsByEmail(dto.getEmail()) && !usuario.getEmail().equals(dto.getEmail())) {

            throw new RuntimeException("E-mail já cadastrado.");
        }

        usuario.setNome(dto.getNome());
        usuario.setEmail(dto.getEmail());
        usuario.setSenha(dto.getSenha());
        usuario.setTipoUsuario(dto.getTipoUsuario());

        usuario = repository.save(usuario);

        return UsuarioMapper.toDTO(usuario);
    }

    public void deletarUsuario(UUID uuid) {

        Usuario usuario = repository.findUsuarioById(uuid)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Usuário não encontrado."));

        repository.delete(usuario);
    }
}