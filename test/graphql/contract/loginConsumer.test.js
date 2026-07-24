const { reporter, flow, handler, mock } = require('pactum');
const pf = require('pactum-flow-plugin');
const { spec } = require('pactum');


function addFlowReporter() {
    pf.config.url = 'http://localhost:8080'; // pactum flow server url
    pf.config.projectId = 'lojaebac-front';
    pf.config.projectName = 'Loja EBAC Front';
    pf.config.version = '1.0.18';
    pf.config.username = 'scanner';
    pf.config.password = 'scanner';
    reporter.add(pf.reporter);
}

// global before
before(async () => {
    addFlowReporter();
    await mock.start(4000);
});

// global after
after(async () => {
    await mock.stop();
    await reporter.end();
});

handler.addInteractionHandler('Login Response', async () => {
    return {
        provider: 'Loja EBAC api',
        flow: 'login',
        request: {
            method: 'POST',
            url: '/public/authUser',
            body: {
                "email": "admin@admin.com",
                "password": "admin123"
            }
        },
        response: {
            status: 200,
            body: {
                "success": true,
            }
        }
    }
})



it('FRONT - Deve autenticar o usuário corretamente', async () => {
    await flow('login')
    .userInteraction('login response')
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
