/* ==========================================================================
   Atividade Prática III - Interatividade e Funcionalidades (JavaScript)
   ========================================================================== */

// --- Executa o código JS apenas após o HTML estar completamente carregado ---
document.addEventListener('DOMContentLoaded', () => {

    /* --- Validação do Formulário (cadastro.html) --- */

    // Seleciona o formulário pelo seu ID (é uma boa prática adicionar um ID ao form)
    // Vamos assumir que você adicionou id="form-cadastro" à tag <form> em cadastro.html
    const formCadastro = document.getElementById('form-cadastro');

    // Verifica se o formulário existe na página atual antes de adicionar o listener
    if (formCadastro) {
        
        // Adiciona um "ouvinte" para o evento de SUBMIT do formulário
        formCadastro.addEventListener('submit', (event) => {
            
            // 1. Previne o comportamento padrão do navegador (que seria recarregar a página)
            event.preventDefault(); 
            console.log('Formulário interceptado!'); // Mensagem para debug no console

            // 2. Chama a função que valida os campos
            const isValid = validarFormulario();

            // 3. Se o formulário for válido, exibe mensagem de sucesso (simulação)
            if (isValid) {
                alert('Cadastro enviado com sucesso! (Simulação)');
                // Aqui, em um projeto real, você enviaria os dados para um servidor.
                // formCadastro.submit(); // Descomente para enviar de verdade (se tiver um 'action' válido)
                formCadastro.reset(); // Limpa o formulário após envio
                removerMensagensErro(); // Limpa mensagens de erro
            } else {
                console.log('Formulário inválido. Verifique os campos.');
            }
        });
    }

    // --- Função Principal de Validação ---
    function validarFormulario() {
        let formValido = true; // Assume que o form é válido inicialmente
        removerMensagensErro(); // Limpa erros anteriores

        // --- Validações individuais --- 
        // (Exemplos - você pode adicionar mais validações)

        // Validação Nome Completo
        const nomeInput = document.getElementById('nome');
        if (nomeInput.value.trim().length < 3) {
            exibirErro(nomeInput, 'O nome deve ter pelo menos 3 caracteres.');
            formValido = false;
        }

        // Validação E-mail (HTML5 já valida o formato, mas podemos adicionar checagem de vazio)
        const emailInput = document.getElementById('email');
        if (emailInput.value.trim() === '') {
            exibirErro(emailInput, 'O e-mail é obrigatório.');
            formValido = false;
        }
        
        // Validação CPF (HTML5 já valida o pattern, mas verificamos se está vazio)
        const cpfInput = document.getElementById('cpf');
        if (cpfInput.value.trim() === '') {
             exibirErro(cpfInput, 'O CPF é obrigatório.');
             formValido = false;
        } else if (!validarCPF(cpfInput.value)) { // Exemplo de validação JS extra (opcional)
             exibirErro(cpfInput, 'CPF inválido (formato ou dígito verificador).');
             formValido = false;
        }

        // Validação Telefone
        const telefoneInput = document.getElementById('telefone');
        if (telefoneInput.value.trim() === '') {
            exibirErro(telefoneInput, 'O telefone é obrigatório.');
            formValido = false;
        }
        // Validação CEP (poderia adicionar validação extra se quisesse)
        const cepInput = document.getElementById('cep');
        if (cepInput.value.trim() === '') {
             exibirErro(cepInput, 'O CEP é obrigatório.');
             formValido = false;
        }
        
        // Validação Data de Nascimento
        const dataNascimentoInput = document.getElementById('data_nascimento');
        if (dataNascimentoInput.value === '') {
            exibirErro(dataNascimentoInput, 'A data de nascimento é obrigatória.');
            formValido = false;
        }

        // Validação Estado
        const estadoSelect = document.getElementById('estado');
        if (estadoSelect.value === '') {
            exibirErro(estadoSelect, 'Selecione um estado.');
            formValido = false;
        }

        // Validação Interesse (Radio Button)
        const interesseRadios = document.querySelectorAll('input[name="interesse"]');
        let interesseSelecionado = false;
        interesseRadios.forEach(radio => {
            if (radio.checked) {
                interesseSelecionado = true;
            }
        });
        if (!interesseSelecionado) {
            // Exibe erro perto do grupo de radios (precisa de um elemento para ancorar)
             const fieldsetInteresse = interesseRadios[0].closest('fieldset'); // Encontra o fieldset pai
             if (fieldsetInteresse) {
                 exibirErro(fieldsetInteresse, 'Selecione uma opção de interesse.', true); // true para inserir antes
             }
            formValido = false;
        }


        return formValido;
    }

    // --- Funções Auxiliares para Exibir e Remover Erros ---
    function exibirErro(inputElement, mensagem, inserirAntes = false) {
        // Cria um elemento <p> para a mensagem de erro
        const erroElement = document.createElement('p');
        erroElement.className = 'mensagem-erro'; // Classe para estilização no CSS
        erroElement.style.color = 'red';        // Estilo básico direto no JS
        erroElement.style.fontSize = '0.8em';   // Tamanho menor
        erroElement.textContent = mensagem;

        // Insere a mensagem de erro logo após o campo (ou antes, se especificado)
        if (inserirAntes) {
             inputElement.parentNode.insertBefore(erroElement, inputElement);
        } else {
             inputElement.parentNode.insertBefore(erroElement, inputElement.nextSibling);
        }
       
        // Adiciona uma classe ao input para estilização (borda vermelha, etc.) - Opcional
        inputElement.classList.add('campo-invalido'); 
    }

    function removerMensagensErro() {
        // Remove todas as mensagens de erro existentes
        const errosAnteriores = document.querySelectorAll('.mensagem-erro');
        errosAnteriores.forEach(erro => erro.remove());

        // Remove a classe de erro dos inputs - Opcional
        const inputsInvalidos = document.querySelectorAll('.campo-invalido');
        inputsInvalidos.forEach(input => input.classList.remove('campo-invalido'));
    }

    // --- Função de Validação de CPF (Exemplo - Opcional mas recomendado) ---
    // Esta função é um exemplo básico e pode ser aprimorada
    function validarCPF(cpf) {
        cpf = cpf.replace(/[^\d]+/g,''); // Remove caracteres não numéricos
        if(cpf == '') return false;
        // Elimina CPFs invalidos conhecidos	
        if (cpf.length != 11 || 
            cpf == "00000000000" || 
            cpf == "11111111111" || 
            // Adicione outras sequências inválidas se desejar
            cpf == "99999999999")
                return false;
        // Valida 1o digito	
        let add = 0;
        for (let i=0; i < 9; i ++)
            add += parseInt(cpf.charAt(i)) * (10 - i);
        let rev = 11 - (add % 11);
        if (rev == 10 || rev == 11)
            rev = 0;
        if (rev != parseInt(cpf.charAt(9)))
            return false;
        // Valida 2o digito	
        add = 0;
        for (let i = 0; i < 10; i ++)
            add += parseInt(cpf.charAt(i)) * (11 - i);
        rev = 11 - (add % 11);
        if (rev == 10 || rev == 11)
            rev = 0;
        if (rev != parseInt(cpf.charAt(10)))
            return false;
        return true;
    }


    /* --- Simulação SPA Básica e Templating (Exemplo Conceitual) --- */
    // Esta parte é mais complexa e depende da estrutura desejada.
    // Aqui um exemplo MUITO simples de como carregar conteúdo dinamicamente:

    const navLinks = document.querySelectorAll('nav a');
    const mainContent = document.querySelector('main');

    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault(); // Previne a navegação padrão
            const pageUrl = link.getAttribute('href');
            
            // Simplesmente redireciona (não é um SPA real, mas evita recarga completa para links internos)
            // Para um SPA real, usaríamos fetch para carregar o conteúdo e injetar no 'mainContent'
             if(pageUrl && pageUrl !== '#') { // Evita links vazios
                // window.location.href = pageUrl; // Redirecionamento simples
                
                // Exemplo de como seria com fetch (mais complexo, requer que as páginas sejam fragmentos HTML)
                fetch(pageUrl)
                    .then(response => response.text())
                    .then(html => {
                        // Precisaria extrair apenas o conteúdo do <main> da página carregada
                        // Exemplo BÁSICO (pode falhar dependendo do HTML):
                        const parser = new DOMParser();
                        const doc = parser.parseFromString(html, 'text/html');
                        const newMainContent = doc.querySelector('main');
                        if (newMainContent && mainContent) {
                            mainContent.innerHTML = newMainContent.innerHTML;
                        } else {
                             // Fallback: Redireciona se não conseguir extrair
                             window.location.href = pageUrl;
                        }
                    })
                    .catch(error => {
                        console.error('Erro ao carregar a página:', error);
                         // Fallback: Redireciona em caso de erro
                         window.location.href = pageUrl;
                    });
             }
        });
    });

    // Exemplo de Templating Simples (Função para gerar HTML)
    function criarCardProjeto(titulo, descricao, imagemSrc) {
        // Esta função recebe dados e retorna uma string HTML formatada
        return `
            <article class="card">
                <img src="${imagemSrc}" alt="Foto do ${titulo}">
                <div class="card-content">
                    <h3>${titulo}</h3>
                    <p>${descricao}</p>
                    <a href="#" class="btn-saiba-mais">Saiba Mais</a> 
                </div>
            </article>
        `;
    }

    // Exemplo de como usar o template (na página projetos.html)
    // Suponha que você tenha um container <div id="lista-projetos"></div> no HTML
    const listaProjetosContainer = document.getElementById('lista-projetos');
    if (listaProjetosContainer) {
         // Dados dos projetos (poderiam vir de uma API no futuro)
         const projetos = [
             { titulo: 'Projeto Alfabetização Digital', descricao: 'Inclusão digital para jovens e adultos.', imagem: 'imagens/projeto1.jpg'},
             { titulo: 'Projeto Horta Comunitária', descricao: 'Alimento saudável e renda para famílias.', imagem: 'imagens/projeto2.jpg'},
             // Adicione mais projetos aqui
         ];

        let htmlProjetos = '';
        projetos.forEach(projeto => {
            htmlProjetos += criarCardProjeto(projeto.titulo, projeto.descricao, projeto.imagem);
        });

        // Insere o HTML gerado no container
        listaProjetosContainer.innerHTML = htmlProjetos;
        
        // Adiciona estilo grid se não foi feito via CSS (Melhor fazer via CSS)
        listaProjetosContainer.style.display = 'grid';
        listaProjetosContainer.style.gridTemplateColumns = 'repeat(auto-fit, minmax(300px, 1fr))';
        listaProjetosContainer.style.gap = 'var(--espaco-m)';
    }


}); // Fim do 'DOMContentLoaded'