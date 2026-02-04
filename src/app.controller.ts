import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
    @Get()
    routeRacine() {
        return 'Bienvenue sur la route racine!';

    }

    


}