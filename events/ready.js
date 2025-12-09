module.exports = {
  name: 'ready',
  once: true,
  execute(client) {
    console.log(`✅ Bot online! Logado como ${client.user.tag}`);
    client.user.setActivity('Desenvolvendo um ebook! 📚', { type: 'Watching' });
  }
};