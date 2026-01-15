import { Controller, Get } from '@nestjs/common';
import { ContributionService } from './contribution.service';

@Controller('contribution')
export class ContributionController {
    constructor(private contributionService: ContributionService) {}

    @Get()
    async index() {
        return this.contributionService.getAllContributions();
    }
}