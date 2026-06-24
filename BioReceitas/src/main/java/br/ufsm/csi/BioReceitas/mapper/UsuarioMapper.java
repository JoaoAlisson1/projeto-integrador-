package br.ufsm.csi.BioReceitas.mapper;

import br.ufsm.csi.BioReceitas.dto.UsuarioRequestDTO;
import br.ufsm.csi.BioReceitas.dto.UsuarioResponseDTO;
import br.ufsm.csi.BioReceitas.model.Usuario;

public class UsuarioMapper {

    public static Usuario toEntity(UsuarioRequestDTO dto) {
        Usuario usuario = new Usuario();
        usuario.setNome(dto.getNome());
        usuario.setEmail(dto.getEmail());
        usuario.setSenha(dto.getSenha()); // aplicar bcrypt
        usuario.setTipoUsuario(dto.getTipoUsuario());
        return usuario;
    }

    public static UsuarioResponseDTO toDTO(Usuario usuario) {
        return new UsuarioResponseDTO(
                usuario.getId(),
                usuario.getNome(),
                usuario.getEmail(),
                usuario.getTipoUsuario(),
                usuario.getDataCadastro()
        );
    }
}