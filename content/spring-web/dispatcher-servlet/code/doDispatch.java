// Simplified DispatcherServlet.doDispatch (Spring MVC 6), comments are ours.
protected void doDispatch(HttpServletRequest request, HttpServletResponse response) throws Exception {
    HandlerExecutionChain chain = null;
    Exception failure = null;
    try {
        chain = getHandler(request);            // 1. ask each HandlerMapping, in order
        if (chain == null) { noHandlerFound(request, response); return; }  // 404

        HandlerAdapter adapter = getHandlerAdapter(chain.getHandler());   // 2. who can call it?

        if (!chain.applyPreHandle(request, response)) return;  // 3. interceptors preHandle

        // 4. resolve arguments, invoke the method, handle the return value
        //    (@ResponseBody: HttpMessageConverter writes the body right here)
        ModelAndView mv = adapter.handle(request, response, chain.getHandler());

        chain.applyPostHandle(request, response, mv);           // 5. interceptors postHandle
    } catch (Exception ex) {
        failure = ex;
    }
    // 6. exception -> HandlerExceptionResolvers (@ExceptionHandler, @ResponseStatus, defaults)
    // 7. ModelAndView -> ViewResolver -> View.render (server-side pages only)
    processDispatchResult(request, response, chain, failure);
    // 8. interceptors afterCompletion (always, if preHandle returned true)
}
