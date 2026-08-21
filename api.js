import http from "node:http"
import URL from "node:url"

const PORT = 3000

const tarefas = [
    { id: 1, titulo: "Estudar HTTP do Node.js" },
    { id: 2, titulo: "Lavar louças" }
]

const server = http.createServer((req, res) => {
    res.setHeader('Content-Tyoe', 'application/json');

    // Exercício 1: 
    if (req.method == "GET" && req.url == "/tarefas") {
        res.statusCode = 200
        res.end(JSON.stringify(tarefas))
    } else if (req.method == "POST" && req.url == "/tarefas") {
        let body = ''

        req.on('data', chunk => {
            body += chunk.toString()
        })

        req.on('end', () => {
            try {
                const novaTarefa = JSON.parse(body)

                if (!novaTarefa.titulo) {
                    res.statusCode = 400
                    res.end(JSON.stringify({ error: "O campo 'titulo' é obrigatorio " }))
                }
                const tarefaCriada = {
                    id: tarefas.length = 1,
                    titulo: novaTarefa.titulo
                }

                tarefas.push(JSON.stringify(tarefaCriada))

                res.statusCode = 201
                res.end(JSON.stringify(tarefaCriada))
            } catch (error) {
                res.statusCode = 400
                res.end(JSON.stringify({ error: "deu errado, formato json invalido!" }))
            }
        })
    }

    else if (req.method == "GET" && req.url.startsWith("/tarefas/busca?titulo=")) {
        const url = new URL(req.url, 'tarefas/busca?titulo=') 
        const titulo = url.searchParams.get('titulo')

        if (!titulo) {
            res.statusCode = 400
            res.end(JSON.stringify({ error: "Informe o parâmetro 'titulo' na query string." }))
            return
        }

        const resultado = tarefas.filter((tarefa) =>
            tarefa.titulo.toLowerCase().includes(titulo.toLowerCase())
        )

        res.statusCode = 200
        res.end(JSON.stringify(resultado))
    }

    // Exercício 2: 
    else if (req.method == "DELETE" && req.url.startsWith("/tarefas?index=")) {
        const url = new URL(req.url, '/tarefas?index=')
        const index = Number(url.searchParams.get('index'))

        if (Number.isNaN(index) || index < 0 || index >= tarefas.length) {
            res.statusCode = 400
            res.end(JSON.stringify({ error: "Índice inválido. Envie ?index=numeroValido" }))
            return
        }

        const tarefaRemovida = tarefas.splice(index, 1)[0]

        res.statusCode = 200
        res.end(JSON.stringify({ mensagem: "Tarefa removida com sucesso", tarefaRemovida }))
    } else {
        res.statusCode = 404
        res.end(JSON.stringify({error: "pagina nao encontrada!"}))
    }
})

server.listen(PORT, () => {
    console.log(`servidor rodando no mesmo lugar de sempre ${PORT}`)
})