using System.ComponentModel.DataAnnotations;

namespace PerfumeStore.Models
{
    public class Product
    {
        public int Id { get; set; }
        [Required] public string Name { get; set; }
        [Required] public string Brand { get; set; }
        public string Description { get; set; }
        [Required] public decimal Price { get; set; }
        [Required] public int VolumeMl { get; set; }
        public string? ImageUrl { get; set; }
    }
}