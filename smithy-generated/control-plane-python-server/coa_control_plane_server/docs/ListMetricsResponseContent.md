# ListMetricsResponseContent

Paginated list of metric definitions. Without `view`, one page of every kind sorted by name: all of them in `models` and the raw SQL ones among them in `metrics`, so a page can hold fewer raw SQL metrics than `maxResults` (following `nextToken` still lists every one). With `view=metrics`, `metrics` only, paged as v0.3.11. With `view=models`, `models` only. A `nextToken` is accepted only under the view that issued it; an offset token from `view=metrics` (or v0.3.11) sent without `view` pages on as `view=metrics`.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**next_token** | **str** | Opaque token for fetching the next page; absent when there are no more results. | [optional] 
**metrics** | [**List[MetricDefinition]**](MetricDefinition.md) | The raw SQL metrics of the page, in the &#x60;MetricDefinition&#x60; shape, byte for byte as v0.3.11 answers them; no other kind is listed here. Absent with &#x60;view&#x3D;models&#x60;. | [optional] 
**models** | [**List[Metric]**](Metric.md) | Every kind of metric, raw SQL included, sorted by name. Absent with &#x60;view&#x3D;metrics&#x60;. | [optional] 

## Example

```python
from coa_control_plane_server.models.list_metrics_response_content import ListMetricsResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of ListMetricsResponseContent from a JSON string
list_metrics_response_content_instance = ListMetricsResponseContent.from_json(json)
# print the JSON string representation of the object
print(ListMetricsResponseContent.to_json())

# convert the object into a dict
list_metrics_response_content_dict = list_metrics_response_content_instance.to_dict()
# create an instance of ListMetricsResponseContent from a dict
list_metrics_response_content_from_dict = ListMetricsResponseContent.from_dict(list_metrics_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


