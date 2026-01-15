import { Injectable } from '@nestjs/common';
import { Contribution } from './contribution.entity';

@Injectable()
export class ContributionService {
    async getAllContributions() {
        return await Contribution.find();
    }
}
