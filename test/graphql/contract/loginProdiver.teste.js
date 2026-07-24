const { reporter, flow } = require('pactum');
const pf = require('pactum-flow-plugin');

function addFlowReporter() {
    pf.config.url = 'http://localhost:8080'; // pactum flow server url
    pf.config.projectId = 'lojaebac-api';
    pf.config.projectName = 'Loja EBAC api';
    pf.config.version = '1.0.18';
    pf.config.username = 'scanner';
    pf.config.password = 'scanner';
    reporter.add(pf.reporter);
}

// global before
before(async () => {
    addFlowReporter();
});

// global after
after(async () => {
    await reporter.end();
});

const { spec } = require('pactum');

it('API - Deve autenticar o usuário corretamente', async () => {
    await flow('login')
        .post('http://lojaebac.ebaconline.art.br/public/authUser')
        .withJson({
            "email": "admin@admin.com",
            "password": "admin123"
        })
        .expectStatus(200)
        .expectJsonMatch({
            success: true,
            token: "string"
        })
});
