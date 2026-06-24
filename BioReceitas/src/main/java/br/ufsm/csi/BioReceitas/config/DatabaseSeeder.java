package br.ufsm.csi.BioReceitas.config;

import br.ufsm.csi.BioReceitas.model.Usuario;
import br.ufsm.csi.BioReceitas.model.enums.TipoUsuario;
import br.ufsm.csi.BioReceitas.repository.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    private final UsuarioRepository usuarioRepository;

    public DatabaseSeeder(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @Override
    public void run(String... args) throws Exception {

        boolean adminExiste = usuarioRepository.findAll().stream()
                .anyMatch(u -> u.getTipoUsuario() == TipoUsuario.ADMIN);

        if (!adminExiste) {
            Usuario adminPadrao = new Usuario();
            adminPadrao.setNome("Admin");
            adminPadrao.setEmail("admin@admin.com");

            adminPadrao.setSenha("admin123");

            adminPadrao.setTipoUsuario(TipoUsuario.ADMIN);
            adminPadrao.setDataCadastro(LocalDateTime.now());

            usuarioRepository.save(adminPadrao);

            System.out.println("\n=================================================");
            System.out.println("DOCKER/APLICAÇÃO: Usuário ADMIN padrão criado!");
            System.out.println("E-mail: admin@admin.com");
            System.out.println(" Senha: admin123");
            System.out.println("=================================================\n");
        }
    }
}