import Program from '.';
import { parseInputString } from '../utils';

describe('Day 1', () => {
    let program: Program;

    beforeEach(() => {
        program = new Program();
    });

    describe('Part 1', () => {
        it('should return 186276', () => {
            const output = program.runPart1(parseInputString(`
                57
                57
                55
                57
                76
                78
                57
                45
                43
                78
                43
                76
                43
                78
                57
                45
                57
                76
                43
                43
                76
            `));

            expect(output).toEqual(186276);
        });
    });

    describe('Part 2', () => {
        it('should return 193050', () => {
            const output = program.runPart2(parseInputString(`
                57
                57
                55
                57
                76
                78
                57
                45
                43
                78
                43
                76
                43
                78
                57
                45
                57
                76
                43
                43
                76
            `));

            expect(output).toEqual(193050);
        });
    });
});
