using Microsoft.AspNetCore.Mvc;
using System.Reflection;

namespace SistemaFinanceiro.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class VersaoSistemaController : ControllerBase
    {
            [HttpGet]
            public ObjectResult Versao()
            {
                    string versao = Assembly.GetEntryAssembly()
                                            .GetCustomAttribute<AssemblyInformationalVersionAttribute>()
                                            .InformationalVersion;
                    string versaoCurta = versao.Split('+')[0];
                    return Ok(versaoCurta);
                }
    }
}

