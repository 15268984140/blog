---
category:
  - 后端
tag:
  - nest

sticky: false
# 是否收藏在博客主题的文章列表中，当填入数字时，数字越大，排名越靠前。
star: false
# 是否将该文章添加至文章列表中
article: true
# 是否将该文章添加至时间线中
timeline: true
---

# nest.js是什么？

nest.js是一个基于node的服务端开发框架，它利用 JavaScript 的渐进增强的能力，使用并完全支持 typeScript,使用注解方式开发，类似springboot

### 安装



```javascript
npm i -g @nestjs/cli  //安装脚手架
nest new project-name // 新建项目，new 项目名称
cd project-name //进入项目所在目录
npm install  //安装依赖
npm run start:dev  //后面加:dev,热启动
```

### 项目结构：

<!-- <img src="C:\Users\acer\AppData\Roaming\Typora\typora-user-images\image-20221207193534524.png"></img> -->



#### controller

​	**控制器**，使用@controller()声明，就是规定前端请求的url，并且接收前端传递的参数

| 注解      | 传参                                                         |
| --------- | ------------------------------------------------------------ |
| @Get()    | url传参，使用@query()接收，动态参数，比如id，使用@param()接收 |
| @Post()   | body传参，使用@body()接收                                    |
| @Patch()  | @param()接收                                                 |
| @Delete() | @param()接收                                                 |

```javascript
@@filename(cats.controller)
import { Controller, Get, Post, Body } from '@nestjs/common';
import { CreateCatDto } from './dto/create-cat.dto';
import { CatsService } from './cats.service';
import { Cat } from './interfaces/cat.interface';

@Controller('cats')
export class CatsController {
  constructor(private catsService: CatsService) {}

  @Post()
  async create(@Body() createCatDto: CreateCatDto) {
    this.catsService.create(createCatDto);
  }

  @Get()
  async findAll(): Promise<Cat[]> {
    return this.catsService.findAll();
  }
}

```



#### service

​	**服务的提供者**,使用@Injectable()声明，在这里处理复杂业务，来做数据查询操作，数据交给controller返回给前端，要使用service，首先在controller导入，然后**注入**

```javascript
@@filename(cats.service)
import { Injectable } from '@nestjs/common';
import { Cat } from './interfaces/cat.interface';

@Injectable()
export class CatsService {
  private readonly cats: Cat[] = [];

  create(cat: Cat) {
    this.cats.push(cat);
  }

  findAll(): Cat[] {
    return this.cats;
  }
}
```



#### module

​	模块，使用@module()注解声明，里面传对象，对象里面默认是当前模块的控制器和提供者，如果在另外一个控制器要使用这个模块的service，使用exports：[xxservice],来暴露,如果要设置成全局模块

```javascript
@@filename(cats/cats.module)
import { Module } from '@nestjs/common';
import { CatsController } from './cats.controller';
import { CatsService } from './cats.service';

@Module({
  controllers: [CatsController],
  providers: [CatsService],
})
export class CatsModule {}
```

管道：数据处理与转换，数据验证
守卫：验证用户登陆，保护路由

过滤器：异常捕获
中间件：日志打印
装饰器：获取数据，实现守卫

### 中间件

使用@Injectable()声明

**局部中间件**

```javascript
@@filename(logger.middleware)
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
   //LoggerMiddleware实现NestMiddleware的use方法，在里面做一些操作
  use(req: Request, res: Response, next: NextFunction) {
    console.log('Request...');
    next();
  }
}
```

在模块使用局部中间件

```javascript
@@filename(app.module)
import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { LoggerMiddleware } from './common/middleware/logger.middleware';
import { CatsModule } from './cats/cats.module';

@Module({
  imports: [CatsModule],
})
export class AppModule implements NestModule {  //AppModule模块名称
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)  //使用的中间件名称
      .forRoutes('cats');  //拦截路径为cats，请求方式为get
  }
}
```

**全局中间件**

```javascript
//main.ts
function LoggerMiddleware(req: Request, res: Response, next: NextFunction) {
  use(req: Request, res: Response, next: NextFunction) {
    console.log('Request...');
    next();
  }
}
//使用全局中间件
app.use(LoggerMiddleware)
```

### 处理跨域

```javascript
npm install cors
npm insatll @types/cors -D  //ts
```

```javascript
import * as cors form 'cors'
//方式一
app.use(cors())

//方式二：允许跨站访问
  app.enableCors();
// 方式三：const app = await NestFactory.create(AppModule, { cors: true });
```

### 拦截器

​	对请求响应进行拦截，统一响应内容

​	1、统一返回格式处理

​		

```javascript
import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class Res implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    console.log('Before...');

    const now = Date.now();
    return next
      .handle()
      .pipe(
        tap(() => console.log(`After... ${Date.now() - now}ms`)),
      );
  }
}
```

