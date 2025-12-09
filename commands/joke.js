const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

const jokes = [
  'Por que o programador não dorme? Porque ele tem bugs para resolver! 🐛',
  'Qual é o café favorito do programador? Java! ☕',
  'Por que o JavaScript não consegue dormir? Porque ele tem callbacks! 😴',
  'O que um programador faz quando está com fome? Ele come bugs! 🍽️',
  'Por que o Python não usa chaves? Porque ele é indentado! 🐍',
  'Qual é a linguagem de programação favorita do pescador? C# (C Sharp)! 🎣',
  'Por que o desenvolvedor não consegue encontrar o erro? Porque ele está no código! 🔍',
  'O que o código disse para o desenvolvedor? "Você me compilou!" 💻',
  'Por que o banco de dados quebrou? Porque não tinha backup! 💾',
  'Qual é o animal favorito do programador? O gato (cat)! 🐱'
];

module.exports = {
  data: new SlashCommandBuilder()
    .setName('joke')
    .setDescription('Conta uma piada aleatória'),
  
  async execute(interaction) {
    const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
    
    const embed = new EmbedBuilder()
      .setTitle('😄 Piada do Dia')
      .setDescription(randomJoke)
      .setColor('#0099ff')
      .setTimestamp();
    
    await interaction.reply({ embeds: [embed] });
  }
};