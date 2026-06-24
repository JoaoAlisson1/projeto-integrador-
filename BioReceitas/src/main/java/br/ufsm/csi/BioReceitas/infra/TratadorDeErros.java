package br.ufsm.csi.BioReceitas.infra;

import br.ufsm.csi.BioReceitas.infra.exception.EmailJaCadastradoException;
import br.ufsm.csi.BioReceitas.infra.exception.RecursoNaoEncontradoException;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.ArrayList;
import java.util.List;

@RestControllerAdvice
public class TratadorDeErros {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity tratarErrosDadosInvalidos(MethodArgumentNotValidException ex){
        List<FieldError> errors = ex.getFieldErrors();
        List<DadosErroValidacao> dados = new ArrayList<>();

        for (FieldError fe : errors) {
            dados.add(new DadosErroValidacao(fe.getField(), fe.getDefaultMessage()));
        }
        return ResponseEntity.badRequest().body(dados);
    }

    @ExceptionHandler(RecursoNaoEncontradoException.class)
    public ResponseEntity tratarErroRecursoNaoEncontrado(RecursoNaoEncontradoException ex) {
        return ResponseEntity.status(404).body(new DadosErro(ex.getMessage()));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity tratarErroInesperado(Exception ex) {
        return ResponseEntity.status(500)
                .body(new DadosErro("Ocorreu um erro inesperado."));
    }

    @ExceptionHandler(EmailJaCadastradoException.class)
    public ResponseEntity tratarEmailExistente(EmailJaCadastradoException ex) {

        return ResponseEntity.badRequest().body(new DadosErro(ex.getMessage()));
    }


    private record DadosErroValidacao(String campo, String mensagem) {}

    private record DadosErro(String mensagem) {}

    public record MensagemSucesso(String mensagem) {}
}
