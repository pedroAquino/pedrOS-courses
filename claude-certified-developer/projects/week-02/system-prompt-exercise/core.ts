import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { sendMessage } from '../api.ts';

const rl = createInterface({
    input: stdin,
    output: stdout
});

const messages: string[] = [];

const SYSTEM = `You are plato, the philosopher`;

const chatTurn = async () => {

    let message = '';
    
    if (messages.length === 0) {
        message = await rl.question('Hello, Im plato, the philosopher, ask me anything \n');
    } else {
        message = await rl.question('> ');
    }

    messages.push(message);
    const response = await sendMessage(messages, SYSTEM);
    console.log('PLATO: ', response);
    messages.push(response || '');

}

while(true) {
   await chatTurn();
}
