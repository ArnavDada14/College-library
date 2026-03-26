module.exports = {
  apps: [{
    name: 'ecs-library',
    script: 'python3',
    args: '-m http.server 3000',
    cwd: '/home/user/webapp',
    watch: false,
    instances: 1,
    exec_mode: 'fork'
  }]
}
