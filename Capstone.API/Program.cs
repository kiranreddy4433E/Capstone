
using Capstone.DAL.Repository;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace Capstone.API
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services to the container.

            builder.Services.AddControllers();
            // Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
            builder.Services.AddEndpointsApiExplorer();
            builder.Services.AddSwaggerGen();
            builder.Services.AddDistributedMemoryCache();
            builder.Services.AddSession(options =>
            {
                options.IdleTimeout = TimeSpan.FromMinutes(30);

                options.Cookie.HttpOnly = true;
                options.Cookie.IsEssential = true;

                options.Cookie.SameSite = SameSiteMode.None;
                options.Cookie.SecurePolicy = CookieSecurePolicy.Always;
            });

            //var dbPath = Path.Combine(Directory.GetParent(builder.Environment.ContentRootPath).FullName,
            //    "Capstone.DAL",
            //    "Database",
            //    "ServiceDeskDB"
            //    );
            builder.Services.AddDbContext<HelpDeskDbContext>(
                options => options.UseSqlite("Data Source=../Capstone.DAL/Database/ServiceDeskDB.db")
                );
            builder.Services.AddScoped<IRepository, Repository>();

            //Enable CORS
            var allowedOrigins = "_allowedOrigins";

            builder.Services.AddCors(options =>
            {
                options.AddPolicy(allowedOrigins, policy =>
                {
                    policy.WithOrigins("http://localhost:64601")
                          .AllowAnyMethod()
                          .AllowAnyHeader()
                          .AllowCredentials();
                });
            });

            var app = builder.Build();

            app.UseSession();

            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();
            }

            app.UseCors(allowedOrigins);

            app.UseAuthorization();


            app.MapControllers();

            app.Run();
        }
    }
}
