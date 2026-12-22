package io.github.marrafon91.planeja_api.dominio.usuario;

import io.github.marrafon91.planeja_api.common.exceptions.ValidationException;
import io.github.marrafon91.planeja_api.common.validation.CampoInvalido;
import io.github.marrafon91.planeja_api.dominio.usuario.dto.AuthResponse;
import io.github.marrafon91.planeja_api.dominio.usuario.dto.LoginForm;
import io.github.marrafon91.planeja_api.dominio.usuario.dto.UsuarioCadastroForm;
import io.github.marrafon91.planeja_api.dominio.usuario.model.UsuarioEntity;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AuthService {

    private  final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(10);

    @Autowired
    private UsuarioRepository usuarioRepository;

    public AuthResponse cadastrar(UsuarioCadastroForm form) {

        if (usuarioRepository.existsByLogin(form.login())) {
            throw new ValidationException(List.of(new CampoInvalido("login", "Login já cadastrado")));
        }

        String senhaCriptografada = encoder.encode(form.senha());

        UsuarioEntity usuario = new UsuarioEntity();
        usuario.setNome(form.nome());
        usuario.setLogin(form.login());
        usuario.setSenha(senhaCriptografada);

        usuario = usuarioRepository.save(usuario);

        return toAuthResponse(usuario);
    }

    public AuthResponse autenticador(LoginForm form) {
        return  null;
    }

    private AuthResponse toAuthResponse(UsuarioEntity usuario) {
        return new AuthResponse(
                null,
                "Bearer",
                0,
                usuario.getNome()
        );
    }
}
