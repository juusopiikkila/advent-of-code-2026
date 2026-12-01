// https://adventofcode.com/2026/day/1

import { ProgramBase } from '../utils';

interface Group {
    number: number
    count: number
}

export default class Program extends ProgramBase {
    getGroups(input: string[]) {
        return input.map(Number).reduce<Group[]>((accumulator, value) => {
            const item = accumulator.find((x) => x.number === value);

            if (item) {
                item.count += 1;
            } else {
                accumulator.push({
                    number: value,
                    count: 1,
                })
            }

            return accumulator;
        }, [])
    }

    getSum(groups: Group[]) {
        return groups
            .slice(0, 3)
            .map((item) => item.number).reduce((total, item) => {
                return total * item;
            });
    }

    runPart1(input: string[]) {
        const sum = this.getSum(this.getGroups(input).sort((a, b) => {
            return b.count - a.count;
        }));

        return sum;
    }

    runPart2(input: string[]) {
        const sum = this.getSum(this.getGroups(input).sort((a, b) => {
            return a.count - b.count;
        }));

        return sum;
    }
}
