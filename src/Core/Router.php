<?php


namespace  App\Core;

class Router{
    private array $routes =[];

    public function add(string $method,string $path,callable| array $handler): void{
        $this-> routes[]=[
            'method'=> stroupper($method),
            'path' => $path,
            'handler'=> $handler
        ];
    }
        public function dispatch(string $uri,string $method) : void {
            $uri = $this->parseUri($uri);
            $method = strtoupper($method);

            foreach($this->routes as $route){
                if($route['method'] !== $method){
                    continue;
                }

                $pattern= $this->buildPattern($route['path']);
                if(preg_match($pattern,$uri,$matches)){
                    array_shift($matches);
                    $this->invokeHandler($route['handler'],$matches);
                    return ;
                }
            }
            $this->handle404();
        }
         private function handle404(): void {
        http_response_code(404);
        echo "404 - Page Not Found";
    }
    private function parseUri(string $uri): string {
        $uri= parse_url($uri,PHP_URL_PATH);
        $uri= rtrim($uri,'/');
        return $uri ?: '/';
    }
    private function buildPattern(string $path): string {
        $pattern = preg_replace('/\{(\w+)\}/', '(?P<$1>[^/]+)', $path);
        return '#^' . $pattern . '$#';
    }
    private function invokeHandler(callable|array $handler, array $params): void {
        if(is_array($handler)){
            [$controllerClass,$method]
        }
}